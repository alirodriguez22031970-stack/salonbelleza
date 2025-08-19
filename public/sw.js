// Service Worker personalizado para notificaciones
const CACHE_NAME = 'valentina-beauty-v1';
const urlsToCache = [
  '/',
  '/static/js/bundle.js',
  '/static/css/main.css',
  '/favicon.ico'
];

// Instalar Service Worker
self.addEventListener('install', function(event) {
  console.log('Service Worker instalado');
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function(cache) {
        console.log('Cache abierto');
        return cache.addAll(urlsToCache);
      })
  );
  self.skipWaiting();
});

// Activar Service Worker
self.addEventListener('activate', function(event) {
  console.log('Service Worker activado');
  event.waitUntil(
    caches.keys().then(function(cacheNames) {
      return Promise.all(
        cacheNames.map(function(cacheName) {
          if (cacheName !== CACHE_NAME) {
            console.log('Eliminando cache antiguo:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Manejar mensajes
self.addEventListener('message', function(event) {
  console.log('Mensaje recibido en Service Worker:', event.data);
  
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

// Manejar notificaciones push
self.addEventListener('push', function(event) {
  console.log('Notificación push recibida:', event);
  
  if (event.data) {
    try {
      const data = event.data.json();
      const options = {
        body: data.body || data.message || 'Nueva cita agendada',
        icon: data.icon || '/favicon.ico',
        badge: '/favicon.ico',
        tag: 'nueva-cita',
        requireInteraction: true,
        data: data.data || {},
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

      event.waitUntil(
        self.registration.showNotification(
          data.title || 'Nueva Cita - Valentina Beauty', 
          options
        )
      );
    } catch (error) {
      console.error('Error procesando notificación push:', error);
      
      // Fallback: notificación simple
      const options = {
        body: 'Nueva cita agendada',
        icon: '/favicon.ico',
        badge: '/favicon.ico',
        tag: 'nueva-cita',
        requireInteraction: true
      };

      event.waitUntil(
        self.registration.showNotification('Nueva Cita - Valentina Beauty', options)
      );
    }
  }
});

// Manejar clic en notificación
self.addEventListener('notificationclick', function(event) {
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
self.addEventListener('notificationclose', function(event) {
  console.log('Notificación cerrada:', event);
});

// Interceptar peticiones para cache
self.addEventListener('fetch', function(event) {
  event.respondWith(
    caches.match(event.request)
      .then(function(response) {
        // Devolver desde cache si está disponible
        if (response) {
          return response;
        }
        return fetch(event.request);
      }
    )
  );
}); 