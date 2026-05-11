import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { Container, Tabs, Tab, Box, Typography } from '@mui/material';

export default function MainLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Sincroniza a aba com a URL atual
  const currentTab = location.pathname.includes('vision') ? 1 : 0;

  return (
    <Box 
      sx={{ 
        minHeight: '100vh', 
        width: '100vw', 
        bgcolor: '#0f0014', // witch-dark
        display: 'flex', 
        flexDirection: 'column',
        alignItems: 'center'
      }}
    >
      {/* NAVBAR MÍSTICA */}
      <Box 
        sx={{ 
          width: '100%', 
          sticky: 'top', 
          position: 'sticky',
          top: 0, 
          zIndex: 50, 
          backdropFilter: 'blur(12px)', 
          bgcolor: 'rgba(15, 0, 20, 0.8)', // witch-dark com transparência
          borderBottom: '1px solid rgba(123, 44, 191, 0.2)', // borda roxa sutil
        }}
      >
        <Container maxWidth="md">
          <Tabs 
            value={currentTab} 
            onChange={(_, v) => navigate(v === 0 ? 'oracle' : 'vision')}
            centered
            indicatorColor="primary"
            textColor="primary"
            sx={{
              '& .MuiTabs-indicator': {
                height: '3px',
                borderRadius: '3px 3px 0 0',
                boxShadow: '0 0 15px #7B2CBF',
              },
              '& .MuiTab-root': {
                fontWeight: 'bold',
                letterSpacing: '0.1em',
                py: 2,
                transition: 'all 0.3s',
                '&:hover': {
                  color: 'primary.light',
                  opacity: 1,
                },
              }
            }}
          >
            <Tab label="Oráculo" />
            <Tab label="Visão" />
          </Tabs>
        </Container>
      </Box>

      {/* ÁREA DE CONTEÚDO DINÂMICO */}
      <Box 
        component="main" 
        sx={{ 
          width: '100%', 
          flexGrow: 1, 
          py: { xs: 4, md: 8 }, // Espaçamento maior no desktop
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        <Container maxWidth="md">
          {/* Aqui entram OraclePage ou VisionPage */}
          <Outlet />
        </Container>
      </Box>

      {/* RODAPÉ PADRONIZADO */}
      <Box 
        component="footer" 
        sx={{ 
          py: 4, 
          width: '100%', 
          textAlign: 'center', 
          opacity: 0.3 
        }}
      >
        <Typography variant="caption" sx={{ letterSpacing: '0.3em', color: 'white' }}>
          WITCHAI • 2026
        </Typography>
      </Box>
    </Box>
  );
}
