import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ServiciosList from './components/ServiciosList';
import AgendarCita from './components/AgendarCita';
import AdminPanel from './components/AdminPanel';
import Login from './components/Login';
import { CssBaseline, Container } from '@mui/material';

function App() {
  return (
    <Router>
      <CssBaseline />
      <Container maxWidth="md">
        <Routes>
          <Route path="/" element={<ServiciosList />} />
          <Route path="/agendar" element={<AgendarCita />} />
          <Route path="/admin" element={<Login />} />
          <Route path="/admin/panel" element={<AdminPanel />} />
        </Routes>
      </Container>
    </Router>
  );
}

export default App; 