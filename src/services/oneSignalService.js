// Servicio para manejar notificaciones push
class NotificationService {
  constructor() {
    this.isInitialized = false;
    this.isAdmin = false;
    this.adminSessionId = null;
  }

  // Inicializar servicio de notificaciones
  async initialize(isAdminUser = false) {
    if (this.isInitialized) return true;

    this.isAdmin = isAdminUser;
    
    // Generar ID de sesión único para el administrador
    if (isAdminUser) {
      this.adminSessionId = `admin_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      console.log('ID de sesión de administrador:', this.adminSessionId);
    }
    
    try {
      // Registrar nuestro Service Worker personalizado
      if ('serviceWorker' in navigator) {
        try {
          const registration = await navigator.serviceWorker.register('/sw.js');
          console.log('Service Worker personalizado registrado:', registration);
          
          // Esperar a que el Service Worker esté activo
          if (registration.installing) {
            await new Promise(resolve => {
              registration.installing.addEventListener('statechange', () => {
                if (registration.installing.state === 'activated') {
                  resolve();
                }
              });
            });
          }
        } catch (error) {
          console.error('Error registrando Service Worker personalizado:', error);
        }
      }

      console.log('Servicio de notificaciones inicializado correctamente');
      this.isInitialized = true;
      
      return true;
    } catch (error) {
      console.error('Error inicializando servicio de notificaciones:', error);
      this.isInitialized = true; // Marcar como inicializado para usar fallback
      return false;
    }
  }

  // Solicitar permisos de notificación
  async requestPermission() {
    try {
      if ('Notification' in window && Notification.permission === 'default') {
        const permission = await Notification.requestPermission();
        console.log('Permisos de notificación:', permission);
        return permission === 'granted';
      } else if (Notification.permission === 'granted') {
        console.log('Permisos de notificación ya concedidos');
        return true;
      } else {
        console.log('Permisos de notificación denegados');
        return false;
      }
    } catch (error) {
      console.error('Error solicitando permisos:', error);
      return false;
    }
  }

  // Enviar notificación al administrador
  async sendNotificationToAdmin(citaData) {
    try {
      // Solo enviar notificación si el usuario actual es administrador
      if (!this.isAdmin) {
        console.log('Usuario no es administrador, no se envía notificación');
        return false;
      }

      // Verificar que sea la sesión correcta del administrador
      if (!this.adminSessionId) {
        console.log('No hay ID de sesión de administrador');
        return false;
      }

      console.log('Enviando notificación al administrador con sesión:', this.adminSessionId);
      console.log('Datos de la cita:', citaData);

      // Enviar notificación local inmediatamente
      const localResult = await this.sendLocalNotification(citaData);
      console.log('Resultado notificación local:', localResult);
      
      // También intentar enviar a través de Firebase para otros dispositivos
      const firebaseResult = await this.sendFirebaseNotification(citaData);
      console.log('Resultado notificación Firebase:', firebaseResult);
      
      return localResult || firebaseResult;
    } catch (error) {
      console.error('Error enviando notificación:', error);
      return false;
    }
  }

  // Enviar notificación local
  async sendLocalNotification(citaData) {
    try {
      console.log('Intentando enviar notificación local...');
      console.log('Permisos de notificación:', Notification.permission);
      
      if ('Notification' in window && Notification.permission === 'granted') {
        const notification = new Notification('Nueva Cita - Valentina Beauty', {
          body: `${citaData.nombre} - ${citaData.fecha} ${citaData.hora}`,
          icon: '/favicon.ico',
          badge: '/favicon.ico',
          tag: 'nueva-cita',
          requireInteraction: true,
          silent: false,
          data: {
            sessionId: this.adminSessionId,
            citaData: citaData
          }
        });

        // Configurar acción al hacer clic
        notification.onclick = () => {
          console.log('Notificación clickeada, redirigiendo a admin...');
          window.focus();
          window.location.href = '/admin';
          notification.close();
        };

        // Configurar acción al cerrar
        notification.onclose = () => {
          console.log('Notificación local cerrada');
        };

        console.log('Notificación local enviada al administrador');
        return true;
      } else {
        console.log('Permisos de notificación no concedidos o no soportados');
        console.log('Notification API disponible:', 'Notification' in window);
        console.log('Permisos actuales:', Notification.permission);
        return false;
      }
    } catch (error) {
      console.error('Error enviando notificación local:', error);
      return false;
    }
  }

  // Enviar notificación a través de Firebase
  async sendFirebaseNotification(citaData) {
    try {
      // Guardar la notificación en Firestore para que otros dispositivos la reciban
      const { addDoc, collection } = await import('firebase/firestore');
      const { db } = await import('../firebase');
      
      await addDoc(collection(db, 'admin_notifications'), {
        sessionId: this.adminSessionId,
        citaData: citaData,
        timestamp: new Date(),
        title: 'Nueva Cita - Valentina Beauty',
        body: `${citaData.nombre} - ${citaData.fecha} ${citaData.hora}`,
        url: '/admin'
      });
      
      console.log('Notificación guardada en Firebase para otros dispositivos');
      return true;
    } catch (error) {
      console.error('Error enviando notificación a Firebase:', error);
      return false;
    }
  }

  // Verificar si el usuario está suscrito
  async isSubscribed() {
    return 'Notification' in window && Notification.permission === 'granted';
  }

  // Suscribir al usuario
  async subscribe() {
    return this.requestPermission();
  }

  // Marcar como administrador
  setAsAdmin() {
    this.isAdmin = true;
    if (!this.adminSessionId) {
      this.adminSessionId = `admin_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    }
    console.log('Usuario marcado como administrador con sesión:', this.adminSessionId);
  }

  // Verificar si es administrador
  isAdminUser() {
    return this.isAdmin && this.adminSessionId;
  }

  // Obtener ID de sesión del administrador
  getAdminSessionId() {
    return this.adminSessionId;
  }
}

export default new NotificationService(); 