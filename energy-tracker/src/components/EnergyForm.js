import React, { useState } from 'react';
import { TextField, Button, Box, Typography, Alert, Paper } from '@mui/material';
import { createTheme, ThemeProvider, styled } from '@mui/material/styles';


const energyMasterTheme = createTheme({
  palette: {
    primary: {
      main: '#93D500', 
      contrastText: '#FFFFFF', 
    },
    background: {
      default: '#F0F4F7', 
      paper: '#FFFFFF',   
    },
    text: {
      primary: '#021C34', 
      secondary: '#4A4A4A', 
    },
  },
  typography: {
    fontFamily: ['"Inter"', 'sans-serif'].join(','), 
    h5: {
      color: '#021C34', 
      fontWeight: 700,
      textTransform: 'uppercase', 
      letterSpacing: '2px', 
    },
    button: {
      fontWeight: 600,
      textTransform: 'none',
      letterSpacing: '1px',
    },
  },
});


const PageWrapper = styled('div')(({ theme }) => ({
  backgroundColor: theme.palette.background.default,
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '24px',
}));


const StyledFormCard = styled(Paper)(({ theme }) => ({
  maxWidth: 450,
  padding: '32px',
  borderRadius: '16px',
  boxShadow: '0 12px 28px rgba(2, 28, 52, 0.08), 0 4px 12px rgba(2, 28, 52, 0.04)',
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
  transition: 'transform 0.3s ease-in-out',
  '&:hover': {
    transform: 'translateY(-4px)',
  }
}));


const StyledTextField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: '8px',
    '& fieldset': {
      borderColor: '#E0E0E0',
    },
    '&:hover fieldset': {
      borderColor: theme.palette.primary.main,
    },
    '&.Mui-focused fieldset': {
      borderColor: theme.palette.primary.main,
      borderWidth: '2px', // Borde más grueso al enfocar
    },
  },
}));


const StyledButton = styled(Button)(({ theme }) => ({
  marginTop: '16px',
  padding: '14px',
  borderRadius: '50px',
  transition: 'transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: '0px 8px 20px rgba(147, 213, 0, 0.4)',
  },
}));

function EnergyForm() {
  const [formData, setFormData] = useState({
    date: '',
    source: '',
    location: '',
    consumption: ''
  });
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    if (!formData.date || !formData.source || !formData.location || !formData.consumption) {
      setStatus('error');
      return false;
    }
    const consumptionValue = parseFloat(formData.consumption);
    if (isNaN(consumptionValue) || consumptionValue <= 0) {
      setStatus('error');
      return false;
    }
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setStatus('loading');
      setTimeout(() => {
        console.log('Datos a enviar:', formData);
        setStatus('success');
        setFormData({ date: '', source: '', location: '', consumption: '' });
      }, 2000);
    }
  };

  return (
    <ThemeProvider theme={energyMasterTheme}>
      <PageWrapper>
        <StyledFormCard elevation={3} component="form" onSubmit={handleSubmit}>
          <Typography variant="h5" component="h1" gutterBottom align="center">
            Registro de Consumo
          </Typography>
          
          {status === 'success' && <Alert severity="success">Datos enviados con éxito.</Alert>}
          {status === 'error' && <Alert severity="error">Por favor, revisa todos los campos.</Alert>}
          
          <StyledTextField
            fullWidth
            label="Fecha"
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            InputLabelProps={{ shrink: true }}
          />
          <StyledTextField
            fullWidth
            label="Fuente (ej. solar, eólica)"
            name="source"
            value={formData.source}
            onChange={handleChange}
          />
          <StyledTextField
            fullWidth
            label="Ubicación"
            name="location"
            value={formData.location}
            onChange={handleChange}
          />
          <StyledTextField
            fullWidth
            label="Consumo (en kWh)"
            name="consumption"
            type="number"
            value={formData.consumption}
            onChange={handleChange}
          />
          
          <StyledButton 
            type="submit" 
            variant="contained" 
            color="primary"
            disabled={status === 'loading'}
          >
            {status === 'loading' ? 'Enviando...' : 'Guardar Consumo'}
          </StyledButton>
        </StyledFormCard>
      </PageWrapper>
    </ThemeProvider>
  );
}

export default EnergyForm;