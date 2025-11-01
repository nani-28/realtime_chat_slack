const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
require('dotenv').config();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "http://localhost:3000", // Frontend en Next.js
    methods: ["GET", "POST"]
  }
});

app.use(cors());
app.use(express.json());

// Almacenamiento en memoria de salas y usuarios
const rooms = {}; // { roomId: [userId] }
const users = {}; // { socketId: { name, room } }

io.on('connection', (socket) => {
  console.log('Nuevo cliente conectado:', socket.id);

  // Evento: unirse a una sala
  socket.on('join-room', ({ name, room }) => {
    if (!name || !room) {
      socket.emit('error', 'Nombre y sala son obligatorios');
      return;
    }

    // Guardar info del usuario
    users[socket.id] = { name, room };

    // Unirse a la sala de Socket.IO
    socket.join(room);

    // Inicializar sala si no existe
    if (!rooms[room]) rooms[room] = [];
    rooms[room].push(socket.id);

    // Notificar a todos en la sala que un usuario se unió
    socket.to(room).emit('user-connected', { name, id: socket.id });

    // Enviar lista actualizada de usuarios en la sala
    const roomUsers = rooms[room].map(id => users[id]?.name || 'Anónimo');
    io.to(room).emit('update-users', roomUsers);
  });

  // Evento: enviar mensaje
  socket.on('new-message', ({ text }) => {
    const user = users[socket.id];
    if (!user || !text.trim()) return;

    const message = {
      id: Date.now(),
      text,
      sender: user.name,
      timestamp: new Date().toISOString()
    };

    io.to(user.room).emit('new-message', message);
  });

  // Evento: usuario está escribiendo
  socket.on('typing-start', () => {
    const user = users[socket.id];
    if (user) {
      socket.to(user.room).emit('typing-start', { name: user.name });
    }
  });

  socket.on('typing-stop', () => {
    const user = users[socket.id];
    if (user) {
      socket.to(user.room).emit('typing-stop', { name: user.name });
    }
  });

  // Evento: desconexión
  socket.on('disconnect', () => {
    const user = users[socket.id];
    if (user) {
      const { room, name } = user;

      // Eliminar del arreglo de la sala
      if (rooms[room]) {
        rooms[room] = rooms[room].filter(id => id !== socket.id);
        socket.to(room).emit('user-disconnected', { name });
        io.to(room).emit('update-users', rooms[room].map(id => users[id]?.name || 'Anónimo'));
      }

      delete users[socket.id];
    }
    console.log('Usuario desconectado:', socket.id);
  });
});

const PORT = process.env.PORT || 5001;
app.get('/', (req, res) => {
  res.json({ message: 'Socket.IO Chat Backend - Conéctate desde el frontend' });
});
server.listen(PORT, () => {
  console.log(`Backend corriendo en puerto ${PORT}`);
});