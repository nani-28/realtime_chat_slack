import { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/router';
import io from 'socket.io-client';
import {
  Box,
  Typography,
  List,
  ListItem,
  ListItemAvatar,
  Avatar,
  ListItemText,
  Divider,
  TextField,
  IconButton,
  Paper,
  useTheme,
  Chip,
  CircularProgress,
} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import PersonIcon from '@mui/icons-material/Person';
import ForumIcon from '@mui/icons-material/Forum';
import { keyframes } from '@emotion/react';

let socket;

// Animación de puntos para "escribiendo..."
const bounce = keyframes`
  0%, 60%, 100% { transform: translateY(0); }
  30% { transform: translateY(-5px); }
`;

const TypingDots = () => (
  <Box sx={{ display: 'flex', gap: 0.5, alignItems: 'flex-end', mb: 0.5 }}>
    {[0, 1, 2].map((i) => (
      <Box
        key={i}
        sx={{
          width: 6,
          height: 6,
          borderRadius: '50%',
          bgcolor: 'text.secondary',
          animation: `${bounce} 1.2s infinite`,
          animationDelay: `${i * 0.2}s`,
        }}
      />
    ))}
  </Box>
);

export default function ChatRoom() {
  const router = useRouter();
  const { roomId } = router.query;
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState('');
  const [users, setUsers] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [typingUser, setTypingUser] = useState('');
  const messagesEndRef = useRef(null);
  const theme = useTheme();

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const name = localStorage.getItem('chat-username');
    if (!name || !roomId) {
      router.push('/');
      return;
    }

    socket = io('http://localhost:5001');
    socket.emit('join-room', { name, room: roomId });

    socket.on('new-message', (msg) => setMessages((prev) => [...prev, msg]));
    socket.on('update-users', (userList) => setUsers(userList));
    socket.on('typing-start', ({ name }) => {
      setTypingUser(name);
      setIsTyping(true);
      setTimeout(() => setIsTyping(false), 3000);
    });
    socket.on('typing-stop', () => setIsTyping(false));
    socket.on('error', (msg) => alert(msg));

    return () => socket.disconnect();
  }, [roomId, router]);

  useEffect(() => scrollToBottom(), [messages, scrollToBottom]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (message.trim()) {
      socket.emit('new-message', { text: message });
      setMessage('');
    }
  };

  const handleTyping = (e) => {
    const val = e.target.value;
    setMessage(val);
    if (val.trim()) socket.emit('typing-start');
    else socket.emit('typing-stop');
  };

  if (!roomId) return <CircularProgress sx={{ mt: 4 }} />;

  const currentUser = localStorage.getItem('chat-username');

  return (
    <Box sx={{ display: 'flex', height: '100vh', bgcolor: 'background.default' }}>
      {/* Sidebar - Usuarios */}
      <Paper
        elevation={3}
        sx={{
          width: 280,
          display: 'flex',
          flexDirection: 'column',
          borderRight: `1px solid ${theme.palette.divider}`,
        }}
      >
        <Box sx={{ p: 2, pb: 1 }}>
          <Typography variant="h6">{roomId}</Typography>
        </Box>
        <Divider />
        <Box sx={{ p: 2 }}>
          <Typography variant="subtitle2" color="text.secondary" gutterBottom>
            Usuarios ({users.length})
          </Typography>
          <List dense>
            {users.map((user, i) => (
              <ListItem key={i}>
                <ListItemAvatar>
                  <Avatar>
                    <PersonIcon />
                  </Avatar>
                </ListItemAvatar>
                <ListItemText
                  primary={user}
                  primaryTypographyProps={{
                    fontWeight: user === currentUser ? 'bold' : 'normal',
                  }}
                />
                {user === currentUser && (
                  <Chip label="Tú" size="small" color="primary" />
                )}
              </ListItem>
            ))}
          </List>
        </Box>
      </Paper>

      {/* Chat principal */}
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Header */}
        <Box
          sx={{
            p: 2,
            bgcolor: 'background.paper',
            borderBottom: `1px solid ${theme.palette.divider}`,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <ForumIcon color="primary" />
            <Typography variant="h6">{roomId}</Typography>
            {isTyping && (
              <Box sx={{ display: 'flex', alignItems: 'center', ml: 2 }}>
                <TypingDots />
                <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                  {typingUser} está escribiendo...
                </Typography>
              </Box>
            )}
          </Box>
        </Box>

        {/* Mensajes */}
        <Box
          sx={{
            flex: 1,
            overflowY: 'auto',
            p: 2,
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
          }}
        >
          {messages.map((msg, i) => (
            <Box
              key={i}
              sx={{
                alignSelf: msg.sender === currentUser ? 'flex-end' : 'flex-start',
                maxWidth: '70%',
              }}
            >
              <Paper
                sx={{
                  p: 2,
                  bgcolor: msg.sender === currentUser
                    ? 'primary.main'
                    : 'grey.100',
                  color: msg.sender === currentUser ? 'white' : 'text.primary',
                }}
              >
                <Typography variant="caption" display="block" sx={{ mb: 0.5 }}>
                  <strong>{msg.sender}</strong>
                </Typography>
                <Typography>{msg.text}</Typography>
                <Typography
                  variant="caption"
                  display="block"
                  sx={{ mt: 1, textAlign: 'right' }}
                >
                  {new Date(msg.timestamp).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </Typography>
              </Paper>
            </Box>
          ))}
          <div ref={messagesEndRef} />
        </Box>

        {/* Input */}
        <Box
          component="form"
          onSubmit={handleSendMessage}
          sx={{
            p: 2,
            bgcolor: 'background.paper',
            borderTop: `1px solid ${theme.palette.divider}`,
          }}
        >
          <Box sx={{ display: 'flex', gap: 1 }}>
            <TextField
              fullWidth
              size="small"
              placeholder="Escribe un mensaje..."
              value={message}
              onChange={handleTyping}
              variant="outlined"
            />
            <IconButton
              type="submit"
              color="primary"
              disabled={!message.trim()}
              sx={{ bgcolor: 'primary.main', color: 'white', '&:hover': { bgcolor: 'primary.dark' } }}
            >
              <SendIcon />
            </IconButton>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}