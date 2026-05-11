import { useState } from 'react';
import { Box, Button, Typography, Paper, CircularProgress, Stack } from '@mui/material';
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import DeleteIcon from '@mui/icons-material/Delete';

// Importando o seu serviço de IA
import { askOracle } from '../services/aiService'; 

export default function VisionPage() {
  const [image, setImage] = useState<string | null>(null);
  const [prediction, setPrediction] = useState('');
  const [loading, setLoading] = useState(false);

  // Função para capturar a imagem e converter para Base64 (que a IA geralmente exige)
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const analyzeVision = async () => {
    if (!image) return;
    
    setLoading(true);
    setPrediction (''); // Limpa visão anterior

    try {
      /* DICA: Se o seu askOracle aceitar apenas texto, você pode enviar um 
         prompt pedindo para ele agir como um vidente. 
         Se ele aceitar imagem, passe o estado 'image'.
      */
      const promptMistico = "Analise esta imagem como um oráculo místico. O que as energias e símbolos presentes nela revelam sobre o destino?";
      
      // Chamando seu serviço existente
      const res = await askOracle(promptMistico, image); 
      
      setPrediction(res.replace(/[#*]/g, ''));
    } catch (e) {
      console.error("Erro na leitura mística:", e);
      setPrediction("As névoas estão densas demais agora. Não consegui decifrar esta visão...");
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
        Apresente sua oferenda visual
      </Typography>

      {/* ÁREA DE PREVIEW / UPLOAD */}
      <Paper
        elevation={0}
        sx={{
          height: 350,
          borderRadius: 4,
          border: '2px dashed rgba(123, 44, 191, 0.4)',
          bgcolor: 'rgba(123, 44, 191, 0.05)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          position: 'relative',
          transition: 'all 0.3s ease',
          '&:hover': { bgcolor: 'rgba(123, 44, 191, 0.1)', borderColor: 'primary.main' }
        }}
      >
        {!image ? (
          <label style={{ cursor: 'pointer', textAlign: 'center', width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
            <input type="file" hidden accept="image/*" onChange={handleImageUpload} />
            <PhotoCameraIcon sx={{ fontSize: 60, color: 'primary.main', mb: 2, opacity: 0.6 }} />
            <Typography sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 'medium' }}>
              Toque para revelar a imagem ao Oráculo
            </Typography>
          </label>
        ) : (
          <Box sx={{ width: '100%', height: '100%', position: 'relative' }}>
            <img 
              src={image} 
              alt="Oferenda" 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
            />
            <Button 
              variant="contained" 
              color="error" 
              onClick={() => { setImage(null); setPrediction(''); }}
              sx={{ 
                position: 'absolute', 
                top: 15, 
                right: 15, 
                minWidth: 0, 
                p: 1.5, 
                borderRadius: '50%',
                boxShadow: '0 4px 15px rgba(0,0,0,0.5)'
              }}
            >
              <DeleteIcon sx={{ fontSize: 20 }} />
            </Button>
          </Box>
        )}
      </Paper>

      <Stack spacing={2} sx={{ mt: 4 }}>
        <Button
          fullWidth
          variant="contained"
          size="large"
          disabled={!image || loading}
          onClick={analyzeVision}
          startIcon={loading ? <CircularProgress size={24} color="inherit" /> : <AutoAwesomeIcon />}
          sx={{ 
            py: 2, 
            borderRadius: '50px',
            fontSize: '1.1rem',
            fontWeight: 'bold',
            background: 'linear-gradient(45deg, #7B2CBF 30%, #9D4EDD 90%)',
            boxShadow: '0 4px 20px rgba(123, 44, 191, 0.5)',
            '&:hover': { transform: 'scale(1.02)' },
            transition: 'all 0.3s'
          }}
        >
          {loading ? 'DECIFRANDO NÉVOAS...' : 'LER AURA DA IMAGEM'}
        </Button>
      </Stack>

      {/* REVELAÇÃO DA IA */}
      {prediction && (
        <Paper 
          elevation={0} 
          sx={{ 
            p: 4, 
            mt: 4, 
            borderRadius: 4,
            background: 'rgba(15, 0, 20, 0.7)', 
            border: '1px solid rgba(123, 44, 191, 0.4)',
            backdropFilter: 'blur(15px)',
            animation: 'fadeIn 1s ease-in'
          }}
        >
          <Typography variant="overline" sx={{ color: 'primary.light', fontWeight: 'bold', letterSpacing: 2 }}>
            Visão Manifestada
          </Typography>
          <Typography variant="body1" sx={{ mt: 2, color: '#e0aaff', lineHeight: 1.8, fontSize: '1.1rem' }}>
            {prediction}
          </Typography>
        </Paper>
      )}
    </Box>
  );
}