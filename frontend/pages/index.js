import { useState } from 'react';
import { useRouter } from 'next/router';
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  Container,
  Avatar,
} from '@mui/material';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';

export default function Home() {
  const [name, setName] = useState('');
  const router = useRouter();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) {
      localStorage.setItem('chat-username', name);
      router.push('/rooms');
    }
  };

  return (
    <Container maxWidth="sm" sx={{ height: '100vh', display: 'flex', alignItems: 'center' }}>
      <Paper elevation={6} sx={{ p: 4, width: '100%' }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 3 }}>
          <Avatar sx={{ bgcolor: 'primary.main', mb: 2 }}>
            <AccountCircleIcon />
          </Avatar>
          <Typography variant="h5" component="h1">
            Bienvenido al Chat
          </Typography>
        </Box>

        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Tu nombre"
            variant="outlined"
            value={name}
            onChange={(e) => setName(e.target.value)}
            margin="normal"
            autoFocus
          />
          <Button
            type="submit"
            fullWidth
            variant="contained"
            disabled={!name.trim()}
            sx={{ mt: 2, py: 1.5 }}
          >
            Entrar
          </Button>
        </form>
      </Paper>
    </Container>
  );
}