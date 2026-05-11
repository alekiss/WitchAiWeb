import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { witchTheme } from './styles/theme';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider theme={witchTheme}>
      <CssBaseline /> {/* Limpa o CSS padrão e aplica o fundo do tema */}
      <App />
    </ThemeProvider>
  </React.StrictMode>,
)