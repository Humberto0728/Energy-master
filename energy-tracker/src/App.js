import React from 'react';
import { Box, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';
import EnergyForm from './components/EnergyForm';
import './App.css'; 


const PageBackground = styled(Box)({
  minHeight: '100vh',
  background: 'linear-gradient(135deg, #021C34 0%, #082D5C 100%)', // Degradado de azul oscuro
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '2rem',
});


const Header = styled(Box)({
  position: 'absolute',
  top: 0,
  width: '100%',
  padding: '1rem 2rem',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  boxSizing: 'border-box',
});


const NavLinks = styled(Box)({
  display: 'flex',
  gap: '1.5rem',
  color: '#FFFFFF',
});

const LogoText = styled(Typography)({
  fontWeight: 'bold',
  fontSize: '1.5rem',
  color: '#93D500',
});

function App() {
  return (
    <PageBackground>
      <Header>
        <LogoText>Energy Master</LogoText>
        <NavLinks>
          <Typography variant="body1">INICIO</Typography>
          <Typography variant="body1">SOLUCIONES</Typography>
          <Typography variant="body1">RECURSOS</Typography>
          <Typography variant="body1">CONTACTO</Typography>
        </NavLinks>
      </Header>
      <EnergyForm />
    </PageBackground>
  );
}

export default App;