import { createTheme } from '@mui/material/styles';

export const witchTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#7B2CBF' }, // Roxo neon
    background: {
      default: '#0F0014', // Fundo profundo
      paper: '#1E0B36',   // Card
    },
    text: { primary: '#E0AAFF' },
  },
  shape: { borderRadius: 16 },
});