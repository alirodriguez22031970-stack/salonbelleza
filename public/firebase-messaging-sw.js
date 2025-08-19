// Firebase Cloud Messaging Service Worker
importScripts('https://www.gstatic.com/firebasejs/9.0.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.0.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyDnTys1gfgXaWAC_ewZTpVn5Nk2wJnE18A",
  authDomain: "valentinaa-beauty.firebaseapp.com",
  projectId: "valentinaa-beauty",
  storageBucket: "valentinaa-beauty.firebasestorage.app",
  messagingSenderId: "515107259959",
  appId: "1:515107259959:web:c785834f557f385b28e1b2"
});

const messaging = firebase.messaging();

// Manejar notificaciones push cuando la app está en segundo plano
messaging.onBackgroundMessage((payload) => {
  console.log('Notificación recibida en segundo plano:', payload);
  
  const notificationTitle = payload.notification?.title || 'Nueva Cita - Valentina Beauty';
  const notificationOptions = {
    body: payload.notification?.body || 'Se ha agendado una nueva cita',
    icon: '/favicon.ico',
    badge: '/favicon.ico',
    tag: 'nueva-cita',
    requireInteraction: true,
    data: payload.data || {},
    actions: [
      {
        action: 'view',
        title: 'Ver cita'
      },
      {
        action: 'close',
        title: 'Cerrar'
      }
    ]
  };

  return self.registration.showNotification(notificationTitle, notificationOptions);
});

// Manejar clic en notificación
self.addEventListener('notificationclick', (event) => {
  console.log('Notificación clickeada:', event);
  
  event.notification.close();
  
  if (event.action === 'view') {
    event.waitUntil(
      clients.openWindow('/admin')
    );
  } else if (event.action === 'close') {
    // Solo cerrar la notificación
    return;
  } else {
    // Acción por defecto: abrir panel de administrador
    event.waitUntil(
      clients.openWindow('/admin')
    );
  }
});

// Manejar cierre de notificación
self.addEventListener('notificationclose', (event) => {
  console.log('Notificación cerrada:', event);
}); 