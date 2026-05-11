import { motion } from "framer-motion";
import { Button, Typography, Box, Container } from "@mui/material";
import { useNavigate } from "react-router-dom";

// Ícones do MUI
import DarkModeIcon from '@mui/icons-material/DarkMode';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';

export default function WelcomePage() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: '100vh',
        width: '100vw',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: '#0f0014', // witch-dark
        color: 'white',
        textAlign: 'center',
        padding: 3,
        overflow: 'hidden',
        position: 'fixed', // Garante que ignore qualquer margem de containers pais
        top: 0,
        left: 0,
      }}
    >
      <Container 
        maxWidth="sm" 
        sx={{ 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center' 
        }}
      >
        {/* ÍCONE COM ANIMAÇÃO */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          style={{ position: 'relative', marginBottom: '40px' }}
        >
          {/* Brilho de fundo (Glow) */}
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              bgcolor: '#7b2cbf', // witch-purple
              filter: 'blur(80px)',
              opacity: 0.3,
              borderRadius: '50%',
            }}
          />
          <DarkModeIcon 
            sx={{ fontSize: 120, color: '#7b2cbf', position: 'relative', zIndex: 10 }} 
          />
        </motion.div>

        {/* TÍTULO */}
        <Typography 
          variant="h1" 
          sx={{ 
            fontSize: { xs: '3rem', md: '4.5rem' }, 
            fontWeight: 800, 
            mb: 2, 
            letterSpacing: '-0.05em' 
          }}
        >
          Witch<Box component="span" sx={{ color: '#7b2cbf' }}>AI</Box>
        </Typography>

        {/* SUBTÍTULO */}
        <Typography 
          variant="body1" 
          sx={{ 
            color: 'rgba(224, 170, 255, 0.6)', 
            maxWidth: '450px', 
            mb: 5, 
            fontSize: '1.1rem' 
          }}
        >
          Seu grimório digital. Decifre as névoas do destino com inteligência artificial avançada.
        </Typography>

        {/* BOTÃO */}
        <Button
          variant="contained"
          size="large"
          onClick={() => navigate("/app/oracle")}
          endIcon={<AutoAwesomeIcon />}
          sx={{
            bgcolor: '#7b2cbf',
            '&:hover': { bgcolor: 'rgba(123, 44, 191, 0.8)' },
            px: 6,
            py: 2,
            borderRadius: '50px',
            fontSize: '1.2rem',
            fontWeight: 'bold',
            textTransform: 'none',
            boxShadow: '0 0 30px -5px rgba(123, 44, 191, 0.6)',
          }}
        >
          INICIAR RITUAL
        </Button>
      </Container>

      {/* RODAPÉ */}
      <Box 
        sx={{ 
          position: 'absolute', 
          bottom: 40, 
          opacity: 0.2, 
          letterSpacing: '0.5em', 
          textTransform: 'uppercase' 
        }}
      >
        <Typography variant="caption">Magia & Tecnologia</Typography>
      </Box>
    </Box>
  );
}