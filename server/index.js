const express = require('express');
const webpush = require('web-push');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../build')));

// Generar claves VAPID (ejecutar una vez y guardar las claves)
const vapidKeys = webpush.generateVAPIDKeys();

// Configurar web-push
webpush.setVapidDetails(
  'mailto:tu-email@ejemplo.com', // Tu email
  vapidKeys.publicKey,
  vapidKeys.privateKey
);

// Ruta para enviar notificación push
app.post('/api/send-push', async (req, res) => {
  try {
    const { subscription, payload } = req.body;

    if (!subscription) {
      return res.status(400).json({ error: 'Suscripción requerida' });
    }

    // Enviar notificación
    const result = await webpush.sendNotification(
      subscription,
      JSON.stringify(payload)
    );

    console.log('Notificación enviada:', result);
    res.json({ success: true, message: 'Notificación enviada' });
  } catch (error) {
    console.error('Error al enviar notificación:', error);
    res.status(500).json({ error: 'Error al enviar notificación' });
  }
});

// Ruta para obtener la clave pública VAPID
app.get('/api/vapid-public-key', (req, res) => {
  res.json({ publicKey: vapidKeys.publicKey });
});

// Servir la aplicación React
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../build/index.html'));
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
  console.log('Clave pública VAPID:', vapidKeys.publicKey);
}); 