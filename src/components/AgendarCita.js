import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, addDoc, getDocs, query, where, updateDoc } from 'firebase/firestore';
import { Button, TextField, MenuItem, Typography, Box, Grid, Alert, Select, InputLabel, FormControl, Checkbox, ListItemText } from '@mui/material';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { Link } from 'react-router-dom';
import oneSignalService from '../services/oneSignalService';

// Lista de servicios disponibles
const serviciosDisponibles = [
  'Uñas Semipermanentes',
  'Sistema Jelly Tips',
  'Kapping',
  'Cejas Semipermanentes',
  'Pestañas por punto',
  'Epilación de axilas',
  'Epilación de bozo',
  'Secado y planchado',
  'Cirugía capilar',
];

// Tiempos de duración de cada servicio en minutos
const tiemposServicios = {
  'Uñas Semipermanentes': 60, // 1 hora
  'Sistema Jelly Tips': 180, // 3 horas
  'Kapping': 120, // 2 horas
  'Cejas Semipermanentes': 30, // 30 minutos
  'Pestañas por punto': 30, // 30 minutos
  'Epilación de axilas': 30, // 30 minutos
  'Epilación de bozo': 30, // 30 minutos
  'Secado y planchado': 60, // 1 hora
  'Cirugía capilar': 240, // 4 horas
};

// Función para enviar notificación push a administradores usando Web Push API
const enviarNotificacionAdmin = async (citaData) => {
  try {
    console.log('Nueva cita agendada:', citaData);
    
    // Crear notificación en Firestore para que el administrador la reciba
    await addDoc(collection(db, 'notificaciones'), {
      tipo: 'nueva_cita',
      titulo: 'Nueva Cita Agendada',
      mensaje: `${citaData.nombre} - ${citaData.fecha} ${citaData.hora}`,
      citaData: citaData,
      timestamp: new Date(),
      leida: false
    });
    
    console.log('Cita guardada en Firestore, notificación será enviada al administrador');
    
    // También mostrar una alerta en la página
    alert(`¡Cita agendada exitosamente!\nCliente: ${citaData.nombre}\nFecha: ${citaData.fecha}\nHora: ${citaData.hora}`);
  } catch (error) {
    console.error('Error al enviar notificaciones:', error);
  }
};

const AgendarCita = () => {
  const [success, setSuccess] = useState(false);
  const [citasExistentes, setCitasExistentes] = useState([]);
  const [selectedDate, setSelectedDate] = useState('');

  // Cargar citas existentes al iniciar
  useEffect(() => {
    const fetchCitas = async () => {
      const citasCol = collection(db, 'citas');
      const citasSnapshot = await getDocs(citasCol);
      setCitasExistentes(citasSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    };
    fetchCitas();
  }, []);

  // Función para obtener la hora actual en formato HH:MM
  const getCurrentTime = () => {
    const now = new Date();
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  };

  // Función para verificar si una hora está disponible (no es anterior a la hora actual)
  const isTimeAvailable = (time) => {
    const today = new Date().toISOString().split('T')[0];
    
    // Si la fecha seleccionada es hoy, verificar que la hora no sea anterior a la actual
    if (selectedDate === today) {
      const currentTime = getCurrentTime();
      return time >= currentTime;
    }
    
    // Si es otra fecha, todas las horas están disponibles
    return true;
  };

  // Función para verificar si una fecha/hora está ocupada considerando duración de servicios
  const verificarDisponibilidad = (fecha, hora, serviciosSeleccionados) => {
    // Calcular duración total de los servicios seleccionados
    const duracionTotal = serviciosSeleccionados.reduce((total, servicio) => {
      return total + (tiemposServicios[servicio] || 0);
    }, 0);

    // Convertir hora de inicio a minutos desde medianoche
    const [horaInicio, minutoInicio] = hora.split(':').map(Number);
    const minutosInicio = horaInicio * 60 + minutoInicio;
    
    // Calcular hora de fin
    const minutosFin = minutosInicio + duracionTotal;
    
    // Verificar si hay solapamiento con citas existentes
    return citasExistentes.some(cita => {
      if (cita.fecha !== fecha) return false;
      
      // Calcular duración de la cita existente
      const duracionExistente = Array.isArray(cita.servicio) 
        ? cita.servicio.reduce((total, servicio) => total + (tiemposServicios[servicio] || 0), 0)
        : (tiemposServicios[cita.servicio] || 0);
      
      // Convertir hora de la cita existente a minutos
      const [horaExistente, minutoExistente] = cita.hora.split(':').map(Number);
      const minutosExistenteInicio = horaExistente * 60 + minutoExistente;
      const minutosExistenteFin = minutosExistenteInicio + duracionExistente;
      
      // Verificar solapamiento
      return (minutosInicio < minutosExistenteFin && minutosFin > minutosExistenteInicio);
    });
  };

  return (
    <Box sx={{ mt: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" align="center">Agendar Cita</Typography>
        <Button variant="outlined" color="primary" component={Link} to="/">
          Página Principal
        </Button>
      </Box>
      <Typography align="center" sx={{ mb: 3, color: 'text.secondary', fontSize: '1rem' }}>
        Horario de atención: 8:00 AM a 7:00 PM
      </Typography>
      {selectedDate === new Date().toISOString().split('T')[0] && (
        <Alert severity="info" sx={{ mb: 3 }}>
          <Typography variant="body2">
            <strong>Nota:</strong> Las horas anteriores a la hora actual están deshabilitadas para citas de hoy.
          </Typography>
        </Alert>
      )}
      <Formik
        initialValues={{ nombre: '', telefono: '', servicio: [], fecha: '', hora: '' }}
        validationSchema={Yup.object({
          nombre: Yup.string().required('Requerido'),
          telefono: Yup.string()
            .matches(/^[0-9]+$/, 'Solo se permiten números')
            .min(10, 'El teléfono debe tener al menos 10 dígitos')
            .max(11, 'El teléfono no puede tener más de 11 dígitos')
            .required('Requerido'),
          servicio: Yup.array().min(1, 'Selecciona al menos un servicio').required('Requerido'),
          fecha: Yup.string().required('Requerido'),
          hora: Yup.string().required('Requerido'),
        })}
        onSubmit={async (values, { resetForm, setFieldError }) => {
          // Verificar disponibilidad antes de guardar
          if (verificarDisponibilidad(values.fecha, values.hora, values.servicio)) {
            setFieldError('hora', 'Esta fecha y hora no está disponible debido a la duración de los servicios seleccionados. Por favor selecciona otro horario.');
            return;
          }

          const docRef = await addDoc(collection(db, 'citas'), values);
          const citaData = { id: docRef.id, ...values };
          
          // Agregar timestamp a la cita
          await updateDoc(docRef, {
            createdAt: new Date()
          });
          
          // Enviar notificación a administradores
          await enviarNotificacionAdmin(citaData);
          
          setSuccess(true);
          alert('¡Cita agendada exitosamente! Te hemos enviado un correo de confirmación.');
          resetForm();
          // Recargar citas existentes
          const citasCol = collection(db, 'citas');
          const citasSnapshot = await getDocs(citasCol);
          setCitasExistentes(citasSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
        }}
      >
        {({ values, handleChange, setFieldValue, errors, touched, setFieldError }) => (
          <Form>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Nombre"
                  name="nombre"
                  value={values.nombre}
                  onChange={handleChange}
                  error={touched.nombre && Boolean(errors.nombre)}
                  helperText={touched.nombre && errors.nombre}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Teléfono"
                  name="telefono"
                  type="tel"
                  inputProps={{
                    maxLength: 11,
                    pattern: '[0-9]*',
                    inputMode: 'numeric'
                  }}
                  value={values.telefono}
                  onChange={(e) => {
                    // Solo permitir números
                    const numericValue = e.target.value.replace(/[^0-9]/g, '');
                    // Limitar a 11 caracteres
                    const limitedValue = numericValue.slice(0, 11);
                    handleChange({
                      target: {
                        name: 'telefono',
                        value: limitedValue
                      }
                    });
                  }}
                  error={touched.telefono && Boolean(errors.telefono)}
                  helperText={touched.telefono && errors.telefono}
                  placeholder="Ej: 04121234567"
                />
              </Grid>
              <Grid item xs={12}>
                <FormControl fullWidth error={touched.servicio && Boolean(errors.servicio)}>
                  <InputLabel>Servicio(s)</InputLabel>
                  <Select
                    multiple
                    name="servicio"
                    value={values.servicio}
                    onChange={e => setFieldValue('servicio', e.target.value)}
                    renderValue={selected => selected.join(', ')}
                  >
                    {serviciosDisponibles.map((servicio) => (
                      <MenuItem key={servicio} value={servicio}>
                        <Checkbox checked={values.servicio.indexOf(servicio) > -1} />
                        <ListItemText primary={servicio} />
                      </MenuItem>
                    ))}
                  </Select>
                  {touched.servicio && errors.servicio && (
                    <Typography color="error" variant="caption">{errors.servicio}</Typography>
                  )}
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  type="date"
                  label="Fecha"
                  name="fecha"
                  value={values.fecha}
                  onChange={(e) => {
                    handleChange(e);
                    setSelectedDate(e.target.value);
                  }}
                  error={touched.fecha && Boolean(errors.fecha)}
                  helperText={touched.fecha && errors.fecha}
                  InputLabelProps={{ shrink: true }}
                  inputProps={{ min: new Date().toISOString().split('T')[0] }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth error={touched.hora && Boolean(errors.hora)}>
                  <InputLabel>Hora</InputLabel>
                  <Select
                    name="hora"
                    value={values.hora}
                    onChange={handleChange}
                    label="Hora"
                  >
                    <MenuItem value="08:00" disabled={!isTimeAvailable("08:00")}>
                      8:00 AM {!isTimeAvailable("08:00") && "(No disponible)"}
                    </MenuItem>
                    <MenuItem value="08:30" disabled={!isTimeAvailable("08:30")}>
                      8:30 AM {!isTimeAvailable("08:30") && "(No disponible)"}
                    </MenuItem>
                    <MenuItem value="09:00" disabled={!isTimeAvailable("09:00")}>
                      9:00 AM {!isTimeAvailable("09:00") && "(No disponible)"}
                    </MenuItem>
                    <MenuItem value="09:30" disabled={!isTimeAvailable("09:30")}>
                      9:30 AM {!isTimeAvailable("09:30") && "(No disponible)"}
                    </MenuItem>
                    <MenuItem value="10:00" disabled={!isTimeAvailable("10:00")}>
                      10:00 AM {!isTimeAvailable("10:00") && "(No disponible)"}
                    </MenuItem>
                    <MenuItem value="10:30" disabled={!isTimeAvailable("10:30")}>
                      10:30 AM {!isTimeAvailable("10:30") && "(No disponible)"}
                    </MenuItem>
                    <MenuItem value="11:00" disabled={!isTimeAvailable("11:00")}>
                      11:00 AM {!isTimeAvailable("11:00") && "(No disponible)"}
                    </MenuItem>
                    <MenuItem value="11:30" disabled={!isTimeAvailable("11:30")}>
                      11:30 AM {!isTimeAvailable("11:30") && "(No disponible)"}
                    </MenuItem>
                    <MenuItem value="12:00" disabled={!isTimeAvailable("12:00")}>
                      12:00 PM {!isTimeAvailable("12:00") && "(No disponible)"}
                    </MenuItem>
                    <MenuItem value="12:30" disabled={!isTimeAvailable("12:30")}>
                      12:30 PM {!isTimeAvailable("12:30") && "(No disponible)"}
                    </MenuItem>
                    <MenuItem value="13:00" disabled={!isTimeAvailable("13:00")}>
                      1:00 PM {!isTimeAvailable("13:00") && "(No disponible)"}
                    </MenuItem>
                    <MenuItem value="13:30" disabled={!isTimeAvailable("13:30")}>
                      1:30 PM {!isTimeAvailable("13:30") && "(No disponible)"}
                    </MenuItem>
                    <MenuItem value="14:00" disabled={!isTimeAvailable("14:00")}>
                      2:00 PM {!isTimeAvailable("14:00") && "(No disponible)"}
                    </MenuItem>
                    <MenuItem value="14:30" disabled={!isTimeAvailable("14:30")}>
                      2:30 PM {!isTimeAvailable("14:30") && "(No disponible)"}
                    </MenuItem>
                    <MenuItem value="15:00" disabled={!isTimeAvailable("15:00")}>
                      3:00 PM {!isTimeAvailable("15:00") && "(No disponible)"}
                    </MenuItem>
                    <MenuItem value="15:30" disabled={!isTimeAvailable("15:30")}>
                      3:30 PM {!isTimeAvailable("15:30") && "(No disponible)"}
                    </MenuItem>
                    <MenuItem value="16:00" disabled={!isTimeAvailable("16:00")}>
                      4:00 PM {!isTimeAvailable("16:00") && "(No disponible)"}
                    </MenuItem>
                    <MenuItem value="16:30" disabled={!isTimeAvailable("16:30")}>
                      4:30 PM {!isTimeAvailable("16:30") && "(No disponible)"}
                    </MenuItem>
                    <MenuItem value="17:00" disabled={!isTimeAvailable("17:00")}>
                      5:00 PM {!isTimeAvailable("17:00") && "(No disponible)"}
                    </MenuItem>
                    <MenuItem value="17:30" disabled={!isTimeAvailable("17:30")}>
                      5:30 PM {!isTimeAvailable("17:30") && "(No disponible)"}
                    </MenuItem>
                    <MenuItem value="18:00" disabled={!isTimeAvailable("18:00")}>
                      6:00 PM {!isTimeAvailable("18:00") && "(No disponible)"}
                    </MenuItem>
                    <MenuItem value="18:30" disabled={!isTimeAvailable("18:30")}>
                      6:30 PM {!isTimeAvailable("18:30") && "(No disponible)"}
                    </MenuItem>
                    <MenuItem value="19:00" disabled={!isTimeAvailable("19:00")}>
                      7:00 PM {!isTimeAvailable("19:00") && "(No disponible)"}
                    </MenuItem>
                  </Select>
                  {touched.hora && errors.hora && (
                    <Typography color="error" variant="caption">{errors.hora}</Typography>
                  )}
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <Button type="submit" variant="contained" color="primary" fullWidth>
                  Reservar Cita
                </Button>
              </Grid>
            </Grid>
            {success && <Alert severity="success" sx={{ mt: 2 }}>¡Cita agendada con éxito!</Alert>}
          </Form>
        )}
      </Formik>
    </Box>
  );
};

export default AgendarCita; 