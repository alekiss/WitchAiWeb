import { useState } from 'react';
import { Box, TextField, Button, Typography, Paper, CircularProgress } from '@mui/material';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import { askOracle } from '../services/aiService';

export default function OraclePage() {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleMagic = async () => {
    if (!input.trim()) return; // Evita chamadas vazias
    setLoading(true);
    setResponse('');
    try {
      const res = await askOracle(input);
      const cleanResponse = res
                .replace(/[#*]/g, '')
                .replace(/\n\s*\n/g, '\n\n')
                .trim();
      setResponse(cleanResponse);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ maxWidth: 600, mx: 'auto', p: 2 }}>
      <Typography 
        variant="h5" 
        align="center" 
        sx={{ 
          fontStyle: 'italic', 
          color: 'primary.light', 
          mb: 4,
          textShadow: '0 0 10px rgba(224, 170, 255, 0.3)' 
        }}
      >
        Sussurre suas dúvidas aos astros
      </Typography>

      {/* INPUT CUSTOMIZADO */}
      <TextField
        fullWidth
        multiline
        rows={4}
        placeholder="O que o destino reserva?..."
        variant="standard" // Mudamos para standard para facilitar a remoção da linha
        value={input}
        onChange={(e) => setInput(e.target.value)}
        slotProps={{ input: { disableUnderline: true } }} // Remove a linha branca/azul do MUI
        sx={{ 
          bgcolor: 'rgba(123, 44, 191, 0.1)', // Fundo roxo bem sutil
          borderRadius: 3, 
          p: 2,
          mb: 3,
          border: '1px solid rgba(123, 44, 191, 0.3)',
          transition: 'all 0.3s ease',
          '&:hover': {
            border: '1px solid rgba(123, 44, 191, 0.6)',
            bgcolor: 'rgba(123, 44, 191, 0.15)',
          },
          '& .MuiInputBase-root': {
            color: 'white',
            fontSize: '1.1rem',
          },
          '& .MuiInputBase-input::placeholder': {
            color: 'rgba(255, 255, 255, 0.4)',
            opacity: 1,
          }
        }}
      />

      <Button
        fullWidth
        variant="contained"
        size="large"
        disabled={loading || !input.trim()}
        onClick={handleMagic}
        startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <AutoAwesomeIcon />}
        sx={{ 
          py: 2, 
          borderRadius: '50px',
          fontWeight: 'bold',
          fontSize: '1.1rem',
          background: 'linear-gradient(45deg, #7B2CBF 30%, #9D4EDD 90%)',
          boxShadow: '0 4px 20px rgba(123, 44, 191, 0.5)',
          '&:hover': {
            boxShadow: '0 6px 25px rgba(123, 44, 191, 0.8)',
            transform: 'translateY(-2px)',
          },
          transition: 'all 0.2s ease-in-out'
        }}
      >
        {loading ? 'CANALIZANDO...' : 'CONSULTAR ORÁCULO'}
      </Button>

      {response && (
        <Paper 
          elevation={0} 
          sx={{ 
            p: 4, 
            mt: 5, 
            borderRadius: 4,
            background: 'rgba(15, 0, 20, 0.6)', 
            border: '1px solid rgba(123, 44, 191, 0.4)',
            backdropFilter: 'blur(10px)',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {/* Detalhe estético: um brilho no canto da revelação */}
          <Box sx={{ 
            position: 'absolute', top: -20, right: -20, 
            width: 80, height: 80, bgcolor: 'primary.main', 
            filter: 'blur(50px)', opacity: 0.2 
          }} />

          <Typography 
            variant="overline" 
            sx={{ color: 'primary.light', fontWeight: 'bold', letterSpacing: 3 }}
          >
            Revelação
          </Typography>
          <Typography 
            variant="body1" 
            sx={{ mt: 2, color: '#e0aaff', lineHeight: 1.8, fontSize: '1.1rem' }}
          >
            {response}
          </Typography>
        </Paper>
      )}
    </Box>
  );
}