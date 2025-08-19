import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Typography, 
  Button, 
  Table, 
  TableBody, 
  TableCell, 
  TableContainer, 
  TableHead, 
  TableRow, 
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Divider,
  InputAdornment,
  Container,
  TextField,
  IconButton,
  Chip,
  Card,
  CardContent
} from '@mui/material';
import { Delete, Logout, Edit, Search, ArrowBack, AdminPanelSettings, Download } from '@mui/icons-material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { 
  collection, 
  getDocs, 
  deleteDoc, 
  doc, 
  addDoc,
  onSnapshot,
  query, 
  where, 
  orderBy 
} from 'firebase/firestore';
import { signOut } from 'firebase/auth';
import { db, auth } from '../firebase';
import { useNavigate } from 'react-router-dom';
import pushNotificationService from '../services/pushNotificationService';
import notificationService from '../services/oneSignalService';

const AdminPanel = () => {
  const [citas, setCitas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCita, setSelectedCita] = useState(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [citaToDelete, setCitaToDelete] = useState(null);
  const navigate = useNavigate();

  // Inicializar notificaciones push al cargar el panel
  useEffect(() => {
    const inicializarNotificaciones = async () => {
      console.log('Inicializando notificaciones para administrador...');
      
      // Registrar Service Worker personalizado
      if ('serviceWorker' in navigator) {
        try {
          const registration = await navigator.serviceWorker.register('/sw.js');
          console.log('Service Worker registrado en AdminPanel:', registration);
        } catch (error) {
          console.error('Error registrando Service Worker:', error);
        }
      }
      
      // Inicializar servicio como administrador
      try {
        await notificationService.initialize(true); // Marcar como administrador
        notificationService.setAsAdmin(); // Asegurar que esté marcado como admin
        console.log('Servicio inicializado como administrador');
        
        // Solicitar permisos de notificación
        const hasPermission = await notificationService.requestPermission();
        if (hasPermission) {
          console.log('Permisos de notificación concedidos');
        } else {
          console.log('Permisos de notificación no concedidos');
        }
      } catch (error) {
        console.error('Error inicializando servicio:', error);
      }
      
      // Guardar información del administrador en Firestore
      try {
        const adminSessionId = notificationService.getAdminSessionId();
        await addDoc(collection(db, 'admin_sessions'), {
          sessionId: adminSessionId,
          timestamp: new Date(),
          adminId: auth.currentUser?.uid || 'admin',
          isAdmin: true,
          deviceInfo: {
            userAgent: navigator.userAgent,
            platform: navigator.platform,
            language: navigator.language
          }
        });
        console.log('Sesión de administrador guardada en Firestore:', adminSessionId);
      } catch (error) {
        console.error('Error guardando sesión:', error);
      }
    };

    inicializarNotificaciones();
  }, []);

  // Escuchar nuevas citas en tiempo real
  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'citas'), (snapshot) => {
      snapshot.docChanges().forEach((change) => {
        if (change.type === 'added') {
          const nuevaCita = change.doc.data();
          console.log('Nueva cita detectada:', nuevaCita);
          
          // Solo enviar notificación si este usuario es administrador
          if (notificationService.isAdminUser()) {
            console.log('Enviando notificación al administrador activo');
            notificationService.sendNotificationToAdmin(nuevaCita);
          } else {
            console.log('Usuario no es administrador, no se envía notificación');
          }
        }
      });
    });

    return () => unsubscribe();
  }, []);

  // Escuchar notificaciones de Firebase para otros dispositivos
  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'admin_notifications'), (snapshot) => {
      snapshot.docChanges().forEach((change) => {
        if (change.type === 'added') {
          const notification = change.doc.data();
          console.log('Nueva notificación recibida:', notification);
          
          // Mostrar notificación local si es para este administrador
          if (notification.sessionId === notificationService.getAdminSessionId()) {
            console.log('Mostrando notificación local para este administrador');
            notificationService.sendLocalNotification(notification.citaData);
          }
        }
      });
    });

    return () => unsubscribe();
  }, []);

  // Solicitar permisos de notificación al cargar el panel
  useEffect(() => {
    const solicitarPermisos = async () => {
      try {
        await pushNotificationService.registerServiceWorker();
        await pushNotificationService.subscribeToPushNotifications();
      } catch (error) {
        console.error('Error solicitando permisos:', error);
      }
    };

    solicitarPermisos();
  }, []);

  // Cargar citas
  useEffect(() => {
    const cargarCitas = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'citas'));
        const citasData = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setCitas(citasData);
        setLoading(false);
      } catch (error) {
        console.error('Error cargando citas:', error);
        setLoading(false);
      }
    };

    cargarCitas();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/admin');
    } catch (error) {
      console.error('Error cerrando sesión:', error);
    }
  };

  const handleDeleteCita = async () => {
    if (!citaToDelete) return;

    try {
      await deleteDoc(doc(db, 'citas', citaToDelete.id));
      setCitas(citas.filter(cita => cita.id !== citaToDelete.id));
      setDeleteDialogOpen(false);
      setCitaToDelete(null);
    } catch (error) {
      console.error('Error eliminando cita:', error);
    }
  };

  const openDeleteDialog = (cita) => {
    setCitaToDelete(cita);
    setDeleteDialogOpen(true);
  };

  // Función para generar y descargar imagen de la cita
  const downloadCitaAsPNG = (cita) => {
    // Crear un canvas para generar la imagen
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    // Configurar dimensiones del canvas
    canvas.width = 800;
    canvas.height = 600;
    
    // Configurar fondo
    ctx.fillStyle = '#f8f9fa';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Configurar gradiente de fondo
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, '#667eea');
    gradient.addColorStop(1, '#764ba2');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, 120);
    
    // Configurar estilos de texto
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 32px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Valentina Beauty', canvas.width / 2, 50);
    
    ctx.font = 'bold 24px Arial';
    ctx.fillText('Comprobante de Cita', canvas.width / 2, 85);
    
    // Información de la cita
    ctx.fillStyle = '#2c3e50';
    ctx.font = 'bold 20px Arial';
    ctx.textAlign = 'left';
    ctx.fillText('Información del Cliente:', 50, 160);
    
    ctx.font = '16px Arial';
    ctx.fillText(`Nombre: ${cita.nombre}`, 50, 190);
    ctx.fillText(`Teléfono: ${cita.telefono}`, 50, 220);
    
    ctx.font = 'bold 20px Arial';
    ctx.fillText('Detalles de la Cita:', 50, 260);
    
    ctx.font = '16px Arial';
    ctx.fillText(`Fecha: ${cita.fecha}`, 50, 290);
    ctx.fillText(`Hora: ${cita.hora}`, 50, 320);
    
    // Servicios
    ctx.font = 'bold 20px Arial';
    ctx.fillText('Servicios:', 50, 360);
    
    ctx.font = '16px Arial';
    if (cita.servicios && Array.isArray(cita.servicios)) {
      cita.servicios.forEach((servicio, index) => {
        ctx.fillText(`• ${servicio}`, 70, 390 + (index * 25));
      });
    } else if (cita.servicio) {
      const servicios = Array.isArray(cita.servicio) ? cita.servicio : [cita.servicio];
      servicios.forEach((servicio, index) => {
        ctx.fillText(`• ${servicio}`, 70, 390 + (index * 25));
      });
    }
    
    // Pie de página
    ctx.fillStyle = '#667eea';
    ctx.font = 'bold 18px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('¡Gracias por elegir Valentina Beauty!', canvas.width / 2, 550);
    
    ctx.font = '14px Arial';
    ctx.fillText('Horario de atención: 8:00 AM a 7:00 PM', canvas.width / 2, 575);
    
    // Convertir canvas a imagen y descargar
    canvas.toBlob((blob) => {
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `cita_${cita.nombre}_${cita.fecha}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }, 'image/png');
  };

  // Función para formatear número de teléfono para WhatsApp
  const formatPhoneForWhatsApp = (phoneNumber) => {
    // Eliminar todos los caracteres no numéricos
    const cleanNumber = phoneNumber.replace(/\D/g, '');
    
    // Si el número empieza con 0, eliminarlo
    const numberWithoutZero = cleanNumber.startsWith('0') ? cleanNumber.slice(1) : cleanNumber;
    
    // Agregar código de país +58 para Venezuela
    return `+58${numberWithoutZero}`;
  };

  // Función para abrir WhatsApp con el número formateado
  const openWhatsApp = (cita) => {
    const formattedNumber = formatPhoneForWhatsApp(cita.telefono);
    const message = `Hola ${cita.nombre}, soy Alianys Valentina de Valentina Beauty. Te contacto sobre tu cita programada para el ${cita.fecha} a las ${cita.hora}.`;
    const whatsappUrl = `https://wa.me/${formattedNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const filteredCitas = citas.filter(cita =>
    cita.nombre?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cita.fecha?.includes(searchTerm) ||
    cita.hora?.includes(searchTerm) ||
    cita.servicios?.some(servicio => 
      servicio.toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  if (loading) {
    return (
      <Box sx={{ 
        minHeight: '100vh', 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <Typography variant="h6" sx={{ color: 'white' }}>
          Cargando...
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: { xs: 2, sm: 3 }
    }}>
      <Container maxWidth="xl">
        {/* Header Card */}
        <Card sx={{ 
          mb: 3, 
          background: 'rgba(255, 255, 255, 0.95)',
          borderRadius: 3,
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
        }}>
          <CardContent sx={{ p: 3 }}>
            <Box sx={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              flexDirection: { xs: 'column', sm: 'row' },
              gap: 2
            }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <AdminPanelSettings sx={{ fontSize: 40, color: '#667eea' }} />
                <Typography 
                  variant="h4" 
                  sx={{ 
                    fontWeight: 'bold',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    fontSize: { xs: '1.5rem', sm: '2rem', md: '2.125rem' }
                  }}
                >
                  Panel Administrativo
                </Typography>
              </Box>
              <Box sx={{ 
                display: 'flex', 
                gap: 1,
                flexDirection: { xs: 'column', sm: 'row' }
              }}>
                <Button 
                  variant="outlined" 
                  component="a"
                  href="/"
                  startIcon={<ArrowBack />}
                  sx={{ 
                    borderColor: '#667eea',
                    color: '#667eea',
                    '&:hover': {
                      borderColor: '#764ba2',
                      backgroundColor: 'rgba(102, 126, 234, 0.1)'
                    }
                  }}
                >
                  Menú Principal
                </Button>
                <Button 
                  variant="outlined"
                  startIcon={<Logout />}
                  onClick={handleLogout}
                  sx={{ 
                    borderColor: '#e74c3c',
                    color: '#e74c3c',
                    '&:hover': {
                      borderColor: '#c0392b',
                      backgroundColor: 'rgba(231, 76, 60, 0.1)'
                    }
                  }}
                >
                  Cerrar Sesión
                </Button>
              </Box>
            </Box>
          </CardContent>
        </Card>

        {/* Search Card */}
        <Card sx={{ 
          mb: 3, 
          background: 'rgba(255, 255, 255, 0.95)',
          borderRadius: 3,
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
        }}>
          <CardContent sx={{ p: 3 }}>
            <TextField
              fullWidth
              variant="outlined"
              placeholder="Buscar citas por nombre, fecha, hora o servicio..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search sx={{ color: '#667eea' }} />
                  </InputAdornment>
                ),
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  '& fieldset': {
                    borderColor: '#e0e0e0',
                  },
                  '&:hover fieldset': {
                    borderColor: '#667eea',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: '#667eea',
                  },
                },
              }}
            />
          </CardContent>
        </Card>

        {/* Table Card */}
        <Card sx={{ 
          background: 'rgba(255, 255, 255, 0.95)',
          borderRadius: 3,
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
          overflow: 'hidden'
        }}>
          <CardContent sx={{ p: 0 }}>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow sx={{ backgroundColor: '#f8f9fa' }}>
                    <TableCell sx={{ fontWeight: 'bold', color: '#2c3e50' }}>
                      Cliente
                    </TableCell>
                    <TableCell sx={{ fontWeight: 'bold', color: '#2c3e50' }}>
                      Teléfono
                    </TableCell>
                    <TableCell sx={{ fontWeight: 'bold', color: '#2c3e50' }}>
                      Fecha
                    </TableCell>
                    <TableCell sx={{ fontWeight: 'bold', color: '#2c3e50' }}>
                      Hora
                    </TableCell>
                    <TableCell sx={{ fontWeight: 'bold', color: '#2c3e50' }}>
                      Servicios
                    </TableCell>
                    <TableCell sx={{ fontWeight: 'bold', color: '#2c3e50' }}>
                      Acciones
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredCitas.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} sx={{ textAlign: 'center', py: 4, color: '#7f8c8d' }}>
                        {searchTerm ? 'No se encontraron citas que coincidan con la búsqueda.' : 'No hay citas programadas.'}
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredCitas.map((cita) => (
                      <TableRow 
                        key={cita.id} 
                        sx={{ 
                          '&:hover': { backgroundColor: '#f8f9fa' },
                          borderBottom: '1px solid #ecf0f1'
                        }}
                      >
                        <TableCell sx={{ 
                          fontWeight: '500',
                          color: '#2c3e50'
                        }}>
                          {cita.nombre}
                        </TableCell>
                        <TableCell sx={{ color: '#34495e' }}>
                          {cita.telefono}
                        </TableCell>
                        <TableCell sx={{ color: '#34495e' }}>
                          {cita.fecha}
                        </TableCell>
                        <TableCell sx={{ color: '#34495e' }}>
                          {cita.hora}
                        </TableCell>
                        <TableCell>
                          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                            {cita.servicios && Array.isArray(cita.servicios) ? (
                              cita.servicios.map((servicio, index) => (
                                <Chip
                                  key={index}
                                  label={servicio}
                                  size="small"
                                  sx={{
                                    backgroundColor: '#667eea',
                                    color: 'white',
                                    fontWeight: '500',
                                    '&:hover': {
                                      backgroundColor: '#764ba2'
                                    }
                                  }}
                                />
                              ))
                            ) : cita.servicio ? (
                              <Chip
                                label={Array.isArray(cita.servicio) ? cita.servicio.join(', ') : cita.servicio}
                                size="small"
                                sx={{
                                  backgroundColor: '#667eea',
                                  color: 'white',
                                  fontWeight: '500',
                                  '&:hover': {
                                    backgroundColor: '#764ba2'
                                  }
                                }}
                              />
                            ) : (
                              <Typography variant="body2" sx={{ color: '#95a5a6', fontStyle: 'italic' }}>
                                Sin servicios
                              </Typography>
                            )}
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Box sx={{ display: 'flex', gap: 1 }}>
                            <IconButton
                              onClick={() => downloadCitaAsPNG(cita)}
                              sx={{ 
                                color: '#667eea',
                                '&:hover': { 
                                  backgroundColor: 'rgba(102, 126, 234, 0.1)',
                                  color: '#764ba2'
                                }
                              }}
                              title="Descargar como PNG"
                            >
                              <Download />
                            </IconButton>
                            <IconButton
                              onClick={() => openWhatsApp(cita)}
                              sx={{ 
                                color: '#25d366',
                                '&:hover': { 
                                  backgroundColor: 'rgba(37, 211, 102, 0.1)',
                                  color: '#128c7e'
                                }
                              }}
                              title="Contactar por WhatsApp"
                            >
                              <WhatsAppIcon />
                            </IconButton>
                            <IconButton
                              onClick={() => openDeleteDialog(cita)}
                              sx={{ 
                                color: '#e74c3c',
                                '&:hover': { 
                                  backgroundColor: 'rgba(231, 76, 60, 0.1)',
                                  color: '#c0392b'
                                }
                              }}
                              title="Eliminar cita"
                            >
                              <Delete />
                            </IconButton>
                          </Box>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      </Container>

      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>Confirmar Eliminación</DialogTitle>
        <DialogContent>
          <Typography>
            ¿Estás seguro de que quieres eliminar la cita de {citaToDelete?.nombre} para el {citaToDelete?.fecha} a las {citaToDelete?.hora}?
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancelar</Button>
          <Button onClick={handleDeleteCita} color="error" variant="contained">
            Eliminar
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AdminPanel;