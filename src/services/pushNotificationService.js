// Servicio para manejar notificaciones push
class PushNotificationService {
  constructor() {
    this.isRegistered = false;
  }

  // Registrar Service Worker
  async registerServiceWorker() {
    if (this.isRegistered) {
      return true;
    }

    try {
      // Verificar si el navegador soporta Service Workers
      if ('serviceWorker' in navigator) {
        console.log('Service Worker soportado');
        
        // No registrar Service Workers adicionales ya que OneSignal maneja esto
        this.isRegistered = true;
        return true;
      } else {
        console.log('Service Worker no soportado');
        return false;
      }
    } catch (error) {
      console.error('Error registrando Service Worker:', error);
      return false;
    }
  }

  // Solicitar permisos de notificación
  async requestNotificationPermission() {
    if (!('serviceWorker' in navigator) || !('PushManager' in window)) {
      return 'denied';
    }

    try {
      const permission = await Notification.requestPermission();
      console.log('Permiso de notificación:', permission);
      return permission;
    } catch (error) {
      console.error('Error solicitando permisos:', error);
      return 'denied';
    }
  }

  // Suscribirse a notificaciones push
  async subscribeToPushNotifications() {
    try {
      // Verificar si el navegador soporta notificaciones push
      if (!('serviceWorker' in navigator) || !('PushManager' in window)) {
        console.log('Push notifications no soportadas');
        return null;
      }

      // OneSignal maneja la suscripción automáticamente
      console.log('Suscripción a notificaciones push manejada por OneSignal');
      return true;
    } catch (error) {
      console.error('Error suscribiéndose a notificaciones push:', error);
      return null;
    }
  }

  // Enviar notificación local
  async sendLocalNotification(title, body, icon = '/favicon.ico') {
    try {
      if ('Notification' in window && Notification.permission === 'granted') {
        const notification = new Notification(title, {
          body: body,
          icon: icon,
          badge: icon,
          tag: 'local-notification',
          requireInteraction: true
        });

        notification.onclick = () => {
          window.focus();
          notification.close();
        };

        console.log('Notificación local enviada');
        return true;
      } else {
        console.log('Permisos de notificación no concedidos');
        return false;
      }
    } catch (error) {
      console.error('Error enviando notificación local:', error);
      return false;
    }
  }
}

export default new PushNotificationService(); 