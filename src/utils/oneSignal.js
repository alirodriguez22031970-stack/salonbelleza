// Integración con OneSignal (GRATIS - 10,000 notificaciones/mes)
export class OneSignalService {
  constructor() {
    this.oneSignalAppId = 'TU_ONESIGNAL_APP_ID'; // Obtener en https://app.onesignal.com
  }

  // Inicializar OneSignal
  async initialize() {
    try {
      // Cargar OneSignal SDK
      const script = document.createElement('script');
      script.src = 'https://cdn.onesignal.com/sdks/OneSignalSDK.js';
      document.head.appendChild(script);

      await new Promise((resolve) => {
        script.onload = resolve;
      });

      // Inicializar OneSignal
      window.OneSignal = window.OneSignal || [];
      window.OneSignal.push(() => {
        window.OneSignal.init({
          appId: this.oneSignalAppId,
          notifyButton: {
            enable: true,
          },
          allowLocalhostAsSecureOrigin: true,
        });
      });

      return true;
    } catch (error) {
      console.error('Error al inicializar OneSignal:', error);
      return false;
    }
  }

  // Solicitar permisos
  async requestPermission() {
    try {
      const isSubscribed = await window.OneSignal.isPushNotificationsEnabled();
      
      if (!isSubscribed) {
        await window.OneSignal.registerForPushNotifications();
      }
      
      return isSubscribed;
    } catch (error) {
      console.error('Error al solicitar permisos:', error);
      return false;
    }
  }

  // Enviar notificación a administradores
  async sendNotificationToAdmins(title, message, data = {}) {
    try {
      const response = await fetch('https://onesignal.com/api/v1/notifications', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Basic TU_REST_API_KEY' // Obtener en OneSignal Dashboard
        },
        body: JSON.stringify({
          app_id: this.oneSignalAppId,
          included_segments: ['Administradores'], // Segmento para administradores
          headings: { en: title },
          contents: { en: message },
          data: data,
          chrome_web_icon: '/favicon.ico',
          chrome_web_badge: '/favicon.ico',
          chrome_web_image: '/favicon.ico'
        })
      });

      return response.ok;
    } catch (error) {
      console.error('Error al enviar notificación:', error);
      return false;
    }
  }
} 