import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from '@mui/material';
import { witchTheme } from './styles/theme';
import WelcomePage from './pages/WelcomePage';
import OraclePage from './pages/OraclePage';
import VisionPage from './pages/VisionPage';
import MainLayout from './components/MainLayout';

export default function App() {
  return (
    <ThemeProvider theme={witchTheme}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<WelcomePage />} />
          <Route path="/app" element={<MainLayout />}>
            <Route path="oracle" element={<OraclePage />} />
            <Route path="vision" element={<VisionPage />} />
            <Route index element={<Navigate to="oracle" />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}