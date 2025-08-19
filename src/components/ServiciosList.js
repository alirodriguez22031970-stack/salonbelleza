import React, { useState } from 'react';
import { 
  Button, 
  Card, 
  CardContent, 
  Typography, 
  Grid, 
  Box, 
  CardMedia, 
  IconButton, 
  Container,
  Dialog,
  DialogContent,
  DialogActions
} from '@mui/material';
import { Link } from 'react-router-dom';
import { ArrowBackIos, ArrowForwardIos, Close, ZoomIn } from '@mui/icons-material';
import ListaPrecios from './ListaPrecios';

const fotosUñas = [
  'https://i.imgur.com/gFHHy69.jpg',
  'https://i.imgur.com/v01DdfV.jpeg',
];

const fotosPedicure = [
  'https://i.imgur.com/z39QSFe.jpeg',
  'https://i.imgur.com/AKPQVSs.jpeg',
];

const fotosCejas = [
  'https://i.imgur.com/UhRgE0W.jpeg',
  'https://i.imgur.com/4SJp4CK.jpeg',
];

const fotosSecado = [
  'https://i.imgur.com/7noxFD3.jpeg',
  'https://i.imgur.com/FWRpS2D.jpeg',
];

const fotosCirugia = [
  'https://i.imgur.com/08GvP4y.jpeg',
  'https://i.imgur.com/aocrSNX.jpeg',
];

const fotosDepilacion = [
  'https://i.imgur.com/aSwFDpc.jpeg',
  'https://i.imgur.com/y4Y3DUf.jpeg',
];

const servicios = [
  {
    nombre: 'Sistema Jelly Tips',
    descripcion: 'Cuidado y embellecimiento profesional de tus uñas con técnicas acrílicas y semipermanentes.',
    imagenes: fotosUñas,
  },
  {
    nombre: 'Pedicure',
    descripcion: 'Relaja y cuida tus pies con nuestro pedicure profesional.',
    imagenes: fotosPedicure,
  },
  {
    nombre: 'Cejas semipermanente y Pestañas por punto',
    descripcion: 'Dale forma y definición a tus cejas con técnicas modernas y resalta tu mirada con la colocación profesional de pestañas por punto para un efecto natural y elegante.',
    imagenes: fotosCejas,
  },
  {
    nombre: 'Epilación de axilas y bozo',
    descripcion: 'Piel suave y libre de vello en zonas delicadas.',
    imagenes: fotosDepilacion,
  },
  {
    nombre: 'Secado de cabello',
    descripcion: 'Luce un cabello perfecto con nuestro secado profesional.',
    imagenes: fotosSecado,
  },
  {
    nombre: 'Cirugía capilar',
    descripcion: 'Tratamiento especializado para el cuidado y restauración capilar con técnicas profesionales.',
    imagenes: fotosCirugia,
  },
];

const gradientTextStyle = {
  background: 'linear-gradient(90deg, #e94057 0%, #8a2387 100%)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  fontWeight: 900,
  fontSize: '3.5rem',
  textShadow: '2px 2px 8px rgba(233,64,87,0.15)',
  letterSpacing: '2px',
  marginBottom: '0.5em',
};

const ServiciosList = () => {
  const [slideUñas, setSlideUñas] = useState(0);
  const [slidePedicure, setSlidePedicure] = useState(0);
  const [slideCejas, setSlideCejas] = useState(0);
  const [slideDepilacion, setSlideDepilacion] = useState(0);
  const [slideSecado, setSlideSecado] = useState(0);
  const [slideCirugia, setSlideCirugia] = useState(0);
  
  // Estado para el modal de zoom
  const [zoomModalOpen, setZoomModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState('');
  const [selectedService, setSelectedService] = useState('');

  const handlePrevUñas = () => setSlideUñas((prev) => (prev === 0 ? fotosUñas.length - 1 : prev - 1));
  const handleNextUñas = () => setSlideUñas((prev) => (prev === fotosUñas.length - 1 ? 0 : prev + 1));

  const handlePrevPedicure = () => setSlidePedicure((prev) => (prev === 0 ? fotosPedicure.length - 1 : prev - 1));
  const handleNextPedicure = () => setSlidePedicure((prev) => (prev === fotosPedicure.length - 1 ? 0 : prev + 1));

  const handlePrevCejas = () => setSlideCejas((prev) => (prev === 0 ? fotosCejas.length - 1 : prev - 1));
  const handleNextCejas = () => setSlideCejas((prev) => (prev === fotosCejas.length - 1 ? 0 : prev + 1));

  const handlePrevDepilacion = () => setSlideDepilacion((prev) => (prev === 0 ? fotosDepilacion.length - 1 : prev - 1));
  const handleNextDepilacion = () => setSlideDepilacion((prev) => (prev === fotosDepilacion.length - 1 ? 0 : prev + 1));

  const handlePrevSecado = () => setSlideSecado((prev) => (prev === 0 ? fotosSecado.length - 1 : prev - 1));
  const handleNextSecado = () => setSlideSecado((prev) => (prev === fotosSecado.length - 1 ? 0 : prev + 1));

  const handlePrevCirugia = () => setSlideCirugia((prev) => (prev === 0 ? fotosCirugia.length - 1 : prev - 1));
  const handleNextCirugia = () => setSlideCirugia((prev) => (prev === fotosCirugia.length - 1 ? 0 : prev + 1));

  // Función para abrir el modal de zoom
  const handleImageZoom = (imageUrl, serviceName) => {
    setSelectedImage(imageUrl);
    setSelectedService(serviceName);
    setZoomModalOpen(true);
  };

  // Función para cerrar el modal de zoom
  const handleCloseZoom = () => {
    setZoomModalOpen(false);
    setSelectedImage('');
    setSelectedService('');
  };

  return (
    <Box sx={{ mt: 4, position: 'relative' }}>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: { xs: 'center', sm: 'space-between' },
          flexDirection: { xs: 'column', sm: 'row' },
          mb: 2,
          gap: 2,
        }}
      >
        <Typography align="center" sx={gradientTextStyle}>
          Valentina Beauty
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button
            variant="outlined"
            color="secondary"
            component="a"
            href="https://www.instagram.com/valentinaabeauty?igsh=NG9xMnhyMTRiemwz"
            target="_blank"
            rel="noopener noreferrer"
            sx={{ minWidth: 0, p: 1, borderRadius: '50%' }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="24" height="24" rx="6" fill="url(#ig-gradient)"/>
              <defs>
                <linearGradient id="ig-gradient" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#f58529"/>
                  <stop offset="0.5" stopColor="#dd2a7b"/>
                  <stop offset="1" stopColor="#515bd4"/>
                </linearGradient>
              </defs>
              <path d="M12 7.2A4.8 4.8 0 1 0 12 16.8A4.8 4.8 0 1 0 12 7.2Z" fill="white"/>
              <circle cx="17.5" cy="6.5" r="1.5" fill="white"/>
            </svg>
          </Button>
          <Button variant="outlined" color="secondary" component={Link} to="/admin">
            Iniciar sesión
          </Button>
        </Box>
      </Box>
      <Typography align="center" sx={{ mb: 4, color: 'text.secondary', fontSize: '1.2rem' }}>
        Descubre nuestros servicios profesionales para tu bienestar y belleza.
      </Typography>
      <Grid container spacing={4}>
        {servicios.map((servicio, idx) => (
          <Grid item xs={12} sm={6} md={4} key={idx}>
            <Card sx={{ height: '100%' }}>
              {idx === 0 ? (
                <Box sx={{ position: 'relative' }}>
                  <CardMedia
                    component="img"
                    height="180"
                    image={servicio.imagenes[slideUñas]}
                    alt={servicio.nombre}
                    sx={{ 
                      borderRadius: '16px', 
                      objectFit: 'cover', 
                      width: '100%', 
                      m: 0,
                      cursor: 'pointer',
                      transition: 'transform 0.3s ease',
                      '&:hover': {
                        transform: 'scale(1.05)'
                      }
                    }}
                    onClick={() => handleImageZoom(servicio.imagenes[slideUñas], servicio.nombre)}
                  />
                  <IconButton
                    onClick={handlePrevUñas}
                    sx={{ position: 'absolute', top: '50%', left: 8, transform: 'translateY(-50%)', bgcolor: 'rgba(255,255,255,0.7)' }}
                  >
                    <ArrowBackIos />
                  </IconButton>
                  <IconButton
                    onClick={handleNextUñas}
                    sx={{ position: 'absolute', top: '50%', right: 8, transform: 'translateY(-50%)', bgcolor: 'rgba(255,255,255,0.7)' }}
                  >
                    <ArrowForwardIos />
                  </IconButton>
                  <IconButton
                    onClick={() => handleImageZoom(servicio.imagenes[slideUñas], servicio.nombre)}
                    sx={{ 
                      position: 'absolute', 
                      top: 8, 
                      right: 8, 
                      bgcolor: 'rgba(0,0,0,0.6)', 
                      color: 'white',
                      '&:hover': {
                        bgcolor: 'rgba(0,0,0,0.8)'
                      }
                    }}
                  >
                    <ZoomIn />
                  </IconButton>
                </Box>
              ) : idx === 1 ? (
                <Box sx={{ position: 'relative' }}>
                  <CardMedia
                    component="img"
                    height="180"
                    image={servicio.imagenes[slidePedicure]}
                    alt={servicio.nombre}
                    sx={{ 
                      borderRadius: '16px', 
                      objectFit: 'cover', 
                      width: '100%', 
                      m: 0,
                      cursor: 'pointer',
                      transition: 'transform 0.3s ease',
                      '&:hover': {
                        transform: 'scale(1.05)'
                      }
                    }}
                    onClick={() => handleImageZoom(servicio.imagenes[slidePedicure], servicio.nombre)}
                  />
                  <IconButton
                    onClick={handlePrevPedicure}
                    sx={{ position: 'absolute', top: '50%', left: 8, transform: 'translateY(-50%)', bgcolor: 'rgba(255,255,255,0.7)' }}
                  >
                    <ArrowBackIos />
                  </IconButton>
                  <IconButton
                    onClick={handleNextPedicure}
                    sx={{ position: 'absolute', top: '50%', right: 8, transform: 'translateY(-50%)', bgcolor: 'rgba(255,255,255,0.7)' }}
                  >
                    <ArrowForwardIos />
                  </IconButton>
                  <IconButton
                    onClick={() => handleImageZoom(servicio.imagenes[slidePedicure], servicio.nombre)}
                    sx={{ 
                      position: 'absolute', 
                      top: 8, 
                      right: 8, 
                      bgcolor: 'rgba(0,0,0,0.6)', 
                      color: 'white',
                      '&:hover': {
                        bgcolor: 'rgba(0,0,0,0.8)'
                      }
                    }}
                  >
                    <ZoomIn />
                  </IconButton>
                </Box>
              ) : idx === 2 ? (
                <Box sx={{ position: 'relative' }}>
                  <CardMedia
                    component="img"
                    height="180"
                    image={servicio.imagenes[slideCejas]}
                    alt={servicio.nombre}
                    sx={{ 
                      borderRadius: '16px', 
                      objectFit: 'cover', 
                      width: '100%', 
                      m: 0,
                      cursor: 'pointer',
                      transition: 'transform 0.3s ease',
                      '&:hover': {
                        transform: 'scale(1.05)'
                      }
                    }}
                    onClick={() => handleImageZoom(servicio.imagenes[slideCejas], servicio.nombre)}
                  />
                  <IconButton
                    onClick={handlePrevCejas}
                    sx={{ position: 'absolute', top: '50%', left: 8, transform: 'translateY(-50%)', bgcolor: 'rgba(255,255,255,0.7)' }}
                  >
                    <ArrowBackIos />
                  </IconButton>
                  <IconButton
                    onClick={handleNextCejas}
                    sx={{ position: 'absolute', top: '50%', right: 8, transform: 'translateY(-50%)', bgcolor: 'rgba(255,255,255,0.7)' }}
                  >
                    <ArrowForwardIos />
                  </IconButton>
                  <IconButton
                    onClick={() => handleImageZoom(servicio.imagenes[slideCejas], servicio.nombre)}
                    sx={{ 
                      position: 'absolute', 
                      top: 8, 
                      right: 8, 
                      bgcolor: 'rgba(0,0,0,0.6)', 
                      color: 'white',
                      '&:hover': {
                        bgcolor: 'rgba(0,0,0,0.8)'
                      }
                    }}
                  >
                    <ZoomIn />
                  </IconButton>
                </Box>
              ) : idx === 3 ? (
                <Box sx={{ position: 'relative' }}>
                  <CardMedia
                    component="img"
                    height="180"
                    image={servicio.imagenes[slideDepilacion]}
                    alt={servicio.nombre}
                    sx={{ 
                      borderRadius: '16px', 
                      objectFit: 'cover', 
                      width: '100%', 
                      m: 0,
                      cursor: 'pointer',
                      transition: 'transform 0.3s ease',
                      '&:hover': {
                        transform: 'scale(1.05)'
                      }
                    }}
                    onClick={() => handleImageZoom(servicio.imagenes[slideDepilacion], servicio.nombre)}
                  />
                  <IconButton
                    onClick={handlePrevDepilacion}
                    sx={{ position: 'absolute', top: '50%', left: 8, transform: 'translateY(-50%)', bgcolor: 'rgba(255,255,255,0.7)' }}
                  >
                    <ArrowBackIos />
                  </IconButton>
                  <IconButton
                    onClick={handleNextDepilacion}
                    sx={{ position: 'absolute', top: '50%', right: 8, transform: 'translateY(-50%)', bgcolor: 'rgba(255,255,255,0.7)' }}
                  >
                    <ArrowForwardIos />
                  </IconButton>
                  <IconButton
                    onClick={() => handleImageZoom(servicio.imagenes[slideDepilacion], servicio.nombre)}
                    sx={{ 
                      position: 'absolute', 
                      top: 8, 
                      right: 8, 
                      bgcolor: 'rgba(0,0,0,0.6)', 
                      color: 'white',
                      '&:hover': {
                        bgcolor: 'rgba(0,0,0,0.8)'
                      }
                    }}
                  >
                    <ZoomIn />
                  </IconButton>
                </Box>
              ) : idx === 4 ? (
                <Box sx={{ position: 'relative' }}>
                  <CardMedia
                    component="img"
                    height="180"
                    image={servicio.imagenes[slideSecado]}
                    alt={servicio.nombre}
                    sx={{ 
                      borderRadius: '16px', 
                      objectFit: 'cover', 
                      width: '100%', 
                      m: 0,
                      cursor: 'pointer',
                      transition: 'transform 0.3s ease',
                      '&:hover': {
                        transform: 'scale(1.05)'
                      }
                    }}
                    onClick={() => handleImageZoom(servicio.imagenes[slideSecado], servicio.nombre)}
                  />
                  <IconButton
                    onClick={handlePrevSecado}
                    sx={{ position: 'absolute', top: '50%', left: 8, transform: 'translateY(-50%)', bgcolor: 'rgba(255,255,255,0.7)' }}
                  >
                    <ArrowBackIos />
                  </IconButton>
                  <IconButton
                    onClick={handleNextSecado}
                    sx={{ position: 'absolute', top: '50%', right: 8, transform: 'translateY(-50%)', bgcolor: 'rgba(255,255,255,0.7)' }}
                  >
                    <ArrowForwardIos />
                  </IconButton>
                  <IconButton
                    onClick={() => handleImageZoom(servicio.imagenes[slideSecado], servicio.nombre)}
                    sx={{ 
                      position: 'absolute', 
                      top: 8, 
                      right: 8, 
                      bgcolor: 'rgba(0,0,0,0.6)', 
                      color: 'white',
                      '&:hover': {
                        bgcolor: 'rgba(0,0,0,0.8)'
                      }
                    }}
                  >
                    <ZoomIn />
                  </IconButton>
                </Box>
              ) : idx === 5 ? (
                <Box sx={{ position: 'relative' }}>
                  <CardMedia
                    component="img"
                    height="180"
                    image={servicio.imagenes[slideCirugia]}
                    alt={servicio.nombre}
                    sx={{ 
                      borderRadius: '16px', 
                      objectFit: 'cover', 
                      width: '100%', 
                      m: 0,
                      cursor: 'pointer',
                      transition: 'transform 0.3s ease',
                      '&:hover': {
                        transform: 'scale(1.05)'
                      }
                    }}
                    onClick={() => handleImageZoom(servicio.imagenes[slideCirugia], servicio.nombre)}
                  />
                  <IconButton
                    onClick={handlePrevCirugia}
                    sx={{ position: 'absolute', top: '50%', left: 8, transform: 'translateY(-50%)', bgcolor: 'rgba(255,255,255,0.7)' }}
                  >
                    <ArrowBackIos />
                  </IconButton>
                  <IconButton
                    onClick={handleNextCirugia}
                    sx={{ position: 'absolute', top: '50%', right: 8, transform: 'translateY(-50%)', bgcolor: 'rgba(255,255,255,0.7)' }}
                  >
                    <ArrowForwardIos />
                  </IconButton>
                  <IconButton
                    onClick={() => handleImageZoom(servicio.imagenes[slideCirugia], servicio.nombre)}
                    sx={{ 
                      position: 'absolute', 
                      top: 8, 
                      right: 8, 
                      bgcolor: 'rgba(0,0,0,0.6)', 
                      color: 'white',
                      '&:hover': {
                        bgcolor: 'rgba(0,0,0,0.8)'
                      }
                    }}
                  >
                    <ZoomIn />
                  </IconButton>
                </Box>
              ) : (
                <CardMedia
                  component="img"
                  height="180"
                  image={servicio.imagen}
                  alt={servicio.nombre}
                  sx={{ 
                    borderRadius: '16px', 
                    objectFit: 'cover', 
                    width: '100%', 
                    m: 0,
                    cursor: 'pointer',
                    transition: 'transform 0.3s ease',
                    '&:hover': {
                      transform: 'scale(1.05)'
                    }
                  }}
                  onClick={() => handleImageZoom(servicio.imagen, servicio.nombre)}
                />
              )}
              <CardContent>
                <Typography variant="h6" gutterBottom>{servicio.nombre}</Typography>
                <Typography variant="body2" color="text.secondary">{servicio.descripcion}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5, gap: 2, flexDirection: { xs: 'column', sm: 'row' } }}>
        <ListaPrecios />
        <Button 
          variant="contained" 
          color="primary" 
          size="large" 
          component={Link} 
          to="/agendar"
          sx={{
            background: 'linear-gradient(135deg, #e94057 0%, #8a2387 100%)',
            color: 'white',
            fontWeight: 'bold',
            padding: '12px 24px',
            borderRadius: '25px',
            boxShadow: '0 4px 15px rgba(233, 64, 87, 0.3)',
            '&:hover': {
              background: 'linear-gradient(135deg, #d63384 0%, #7a1f75 100%)',
              transform: 'translateY(-2px)',
              boxShadow: '0 6px 20px rgba(233, 64, 87, 0.4)'
            }
          }}
        >
          Agendar Cita
        </Button>
      </Box>
      <Dialog open={zoomModalOpen} onClose={handleCloseZoom} maxWidth="md" fullWidth>
        <DialogContent sx={{ p: 0 }}>
          <Box sx={{ position: 'relative', width: '100%', height: '100%' }}>
            <img
              src={selectedImage}
              alt={selectedService}
              style={{
                display: 'block',
                maxWidth: '100%',
                maxHeight: '100%',
                margin: 'auto',
                borderRadius: '16px',
                objectFit: 'contain',
              }}
            />
            <IconButton
              onClick={handleCloseZoom}
              sx={{ position: 'absolute', top: 10, right: 10, bgcolor: 'rgba(0,0,0,0.6)', color: 'white' }}
            >
              <Close />
            </IconButton>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseZoom} color="primary">Cerrar</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ServiciosList; 