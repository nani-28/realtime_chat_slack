import { useEffect } from 'react';
import { useRouter } from 'next/router';
import {
  Box,
  Typography,
  Grid,
  Card,
  Avatar,
  Container,
} from '@mui/material';
import ForumIcon from '@mui/icons-material/Forum';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import GamesIcon from '@mui/icons-material/Games';

const roomConfig = [
  { id: 'general', name: 'General', icon: <ForumIcon />, desc: 'Chat general para todos' },
  { id: 'soporte', name: 'Soporte', icon: <SupportAgentIcon />, desc: 'Ayuda técnica' },
  { id: 'random', name: 'Random', icon: <GamesIcon />, desc: 'Conversaciones aleatorias' },
];

export default function RoomsPage() {
  const router = useRouter();

  useEffect(() => {
    const name = localStorage.getItem('chat-username');
    if (!name) router.push('/');
  }, [router]);

  return (
    <Container
      maxWidth="md"
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-start',
        alignItems: 'center',
        px: 2,
        pt: 6,
        pb: 4,
        bgcolor: 'background.default',
      }}
    >
      {/* Título mejorado */}
      <Typography
        variant="h3"
        component="h1"
        fontWeight="bold"
        color="text.primary"
        gutterBottom
        sx={{
          mb: 4,
          textAlign: 'center',
          background: 'linear-gradient(90deg, #1976d2, #3f51b5)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          fontSize: { xs: '2rem', sm: '2.5rem' },
        }}
      >
         Salas de Chat
      </Typography>

      {/* Tarjetas en fila horizontal */}
      <Grid container spacing={3} justifyContent="center">
        {roomConfig.map((room) => (
          <Grid item xs={12} sm={4} key={room.id}>
            <Card
              onClick={() => router.push(`/chat/${room.id}`)}
              sx={{
                cursor: 'pointer',
                transition: '0.3s ease',
                '&:hover': {
                  transform: 'scale(1.05)',
                  boxShadow: 8,
                  bgcolor: 'rgba(224, 226, 228, 0.49)',
                },
                p: 3,
                borderRadius: 3,
                height: '140px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                bgcolor: 'background.paper',
              }}
            >
              <Avatar
                sx={{
                  width: 56,
                  height: 56,
                  bgcolor: 'primary.main',
                  mb: 1,
                }}
              >
                {room.icon}
              </Avatar>
              <Typography variant="h6" fontWeight="600" color="text.primary">
                {room.name}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                {room.desc}
              </Typography>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}