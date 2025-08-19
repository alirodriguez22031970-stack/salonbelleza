import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Typography,
  Box,
  Divider,
  Chip,
  IconButton,
  Card,
  CardContent
} from '@mui/material';
import {
  AttachMoney,
  Close,
  Brush,
  Face,
  Visibility,
  Spa,
  ContentCut,
  LocalOffer,
  Favorite,
  Star
} from '@mui/icons-material';

const ListaPrecios = () => {
  const [open, setOpen] = useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const precios = [
    {
      servicio: 'Uñas Semipermanentes',
      precio: '$8',
      descripcion: 'Manicure semipermanente con esmaltado de larga duración',
      icono: <Favorite />,
      categoria: 'Manicure'
    },
    {
      servicio: 'Sistema Jelly Tips',
      precio: 'Desde $12',
      descripcion: 'Diseño personalizado según complejidad',
      icono: <Brush />,
      categoria: 'Manicure',
      destacado: true
    },
    {
      servicio: 'Kapping',
      precio: '$10 - $12',
      descripcion: 'Refuerzo y protección de uñas naturales',
      icono: <Brush />,
      categoria: 'Manicure'
    },
    {
      servicio: 'Cejas Semipermanentes',
      precio: '$6',
      descripcion: 'Epiladas y pigmentadas',
      icono: <Face />,
      categoria: 'Cejas'
    },
    {
      servicio: 'Cejas (Solo Epiladas)',
      precio: '$3',
      descripcion: 'Diseño y depilación de cejas',
      icono: <Face />,
      categoria: 'Cejas'
    },
    {
      servicio: 'Pestañas por Punto',
      precio: '$7',
      descripcion: 'Extensiones de pestañas por punto',
      icono: <Visibility />,
      categoria: 'Pestañas'
    },
    {
      servicio: 'Epilación de Axilas',
      precio: '$5',
      descripcion: 'Depilación completa de axilas',
      icono: <Spa />,
      categoria: 'Depilación'
    },
    {
      servicio: 'Epilación de Bozo',
      precio: '$2',
      descripcion: 'Depilación de vello facial',
      icono: <Spa />,
      categoria: 'Depilación'
    },
    {
      servicio: 'Secado y Planchado - Cabello Corto',
      precio: '$5',
      descripcion: 'Estilizado para cabello corto',
      icono: <ContentCut />,
      categoria: 'Cabello'
    },
    {
      servicio: 'Secado y Planchado - Cabello Largo',
      precio: '$7',
      descripcion: 'Estilizado para cabello largo',
      icono: <ContentCut />,
      categoria: 'Cabello'
    },
    {
      servicio: 'Cirugía Capilar',
      precio: 'Desde $15',
      descripcion: 'Precio según largo del cabello',
      icono: <LocalOffer />,
      categoria: 'Especializado',
      destacado: true
    }
  ];

  const categorias = [...new Set(precios.map(p => p.categoria))];

  return (
    <>
      <Button
        variant="contained"
        onClick={handleOpen}
        startIcon={<AttachMoney />}
        sx={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          fontWeight: 'bold',
          padding: '12px 24px',
          borderRadius: '25px',
          boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)',
          '&:hover': {
            background: 'linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%)',
            transform: 'translateY(-2px)',
            boxShadow: '0 6px 20px rgba(102, 126, 234, 0.4)'
          }
        }}
      >
        Ver Lista de Precios
      </Button>

      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 3,
            background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
            margin: { xs: '16px', sm: '24px' },
            maxHeight: { xs: '90vh', sm: '80vh' }
          }
        }}
      >
        <DialogTitle sx={{ 
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: { xs: '16px', sm: '20px 24px' }
        }}>
          <Typography 
            variant="h5" 
            sx={{ 
              fontWeight: 'bold',
              fontSize: { xs: '1.25rem', sm: '1.5rem' }
            }}
          >
            Lista de Precios - Valentina Beauty
          </Typography>
          <IconButton
            onClick={handleClose}
            sx={{ color: 'white' }}
          >
            <Close />
          </IconButton>
        </DialogTitle>

        <DialogContent sx={{ padding: '16px' }}>
          <Box sx={{ mb: 3 }}>
            <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', mb: 2 }}>
              Todos nuestros servicios incluyen productos de alta calidad y atención profesional
            </Typography>
          </Box>

          {categorias.map((categoria) => (
            <Box key={categoria} sx={{ mb: 3 }}>
              <Typography 
                variant="h6" 
                sx={{ 
                  fontWeight: 'bold',
                  color: '#667eea',
                  mb: 2,
                  borderBottom: '2px solid #667eea',
                  paddingBottom: 1
                }}
              >
                {categoria}
              </Typography>
              
              <List sx={{ padding: 0 }}>
                {precios
                  .filter(precio => precio.categoria === categoria)
                  .map((precio, index) => (
                    <Card 
                      key={index} 
                      sx={{ 
                        mb: 2,
                        background: precio.destacado ? 'linear-gradient(135deg, #fff3cd 0%, #ffeaa7 100%)' : 'white',
                        border: precio.destacado ? '2px solid #ffc107' : '1px solid #e0e0e0',
                        borderRadius: 2,
                        '&:hover': {
                          transform: 'translateY(-2px)',
                          boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                          transition: 'all 0.3s ease'
                        }
                      }}
                    >
                      <CardContent sx={{ padding: '12px' }}>
                        <Box sx={{ 
                          display: 'flex', 
                          flexDirection: { xs: 'column', sm: 'row' },
                          alignItems: { xs: 'flex-start', sm: 'center' },
                          justifyContent: 'space-between',
                          gap: 1
                        }}>
                          <Box sx={{ 
                            display: 'flex', 
                            alignItems: 'flex-start', 
                            flex: 1,
                            gap: 1
                          }}>
                            <ListItemIcon sx={{ 
                              minWidth: 32, 
                              color: '#667eea',
                              mt: { xs: 0.5, sm: 0 }
                            }}>
                              {precio.icono}
                            </ListItemIcon>
                            <Box sx={{ flex: 1, minWidth: 0 }}>
                              <Typography 
                                variant="h6" 
                                sx={{ 
                                  fontWeight: 'bold', 
                                  color: '#2c3e50',
                                  fontSize: { xs: '1rem', sm: '1.25rem' },
                                  lineHeight: 1.2
                                }}
                              >
                                {precio.servicio}
                              </Typography>
                              <Typography 
                                variant="body2" 
                                color="text.secondary"
                                sx={{ 
                                  fontSize: { xs: '0.875rem', sm: '1rem' },
                                  mt: 0.5
                                }}
                              >
                                {precio.descripcion}
                              </Typography>
                            </Box>
                          </Box>
                          
                          <Box sx={{ 
                            display: 'flex', 
                            flexDirection: { xs: 'row', sm: 'row' },
                            alignItems: 'center', 
                            gap: 1,
                            mt: { xs: 1, sm: 0 },
                            alignSelf: { xs: 'flex-end', sm: 'center' }
                          }}>
                            {precio.destacado && (
                              <Chip 
                                label="Destacado" 
                                size="small" 
                                sx={{ 
                                  backgroundColor: '#ffc107',
                                  color: '#000',
                                  fontWeight: 'bold',
                                  fontSize: { xs: '0.75rem', sm: '0.875rem' }
                                }}
                              />
                            )}
                            <Typography 
                              variant="h5" 
                              sx={{ 
                                fontWeight: 'bold',
                                color: '#667eea',
                                minWidth: 'fit-content',
                                fontSize: { xs: '1.25rem', sm: '1.5rem' },
                                textAlign: { xs: 'right', sm: 'left' }
                              }}
                            >
                              {precio.precio}
                            </Typography>
                          </Box>
                        </Box>
                      </CardContent>
                    </Card>
                  ))}
              </List>
            </Box>
          ))}

          <Box sx={{ 
            mt: 4, 
            p: 3, 
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            borderRadius: 2,
            color: 'white',
            textAlign: 'center'
          }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>
              ¡Reserva tu cita ahora!
            </Typography>
            <Typography variant="body2">
              Los precios pueden variar según la complejidad del servicio y productos utilizados.
            </Typography>
          </Box>
        </DialogContent>

        <DialogActions sx={{ padding: '16px 24px' }}>
          <Button 
            onClick={handleClose}
            variant="outlined"
            sx={{ 
              borderColor: '#667eea',
              color: '#667eea',
              '&:hover': {
                borderColor: '#764ba2',
                backgroundColor: 'rgba(102, 126, 234, 0.1)'
              }
            }}
          >
            Cerrar
          </Button>
          <Button 
            onClick={() => {
              handleClose();
              window.location.href = '/agendar';
            }}
            variant="contained"
            sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              '&:hover': {
                background: 'linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%)'
              }
            }}
          >
            Agendar Cita
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default ListaPrecios; 