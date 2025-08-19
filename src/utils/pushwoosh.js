// Integración con Pushwoosh (GRATIS - 1,000 notificaciones/mes)
export class PushwooshService {
  constructor() {
    this.pushwooshAppId = 'TU_PUSHWOOSH_APP_ID'; // Obtener en https://www.pushwoosh.com
  }

  // Inicializar Pushwoosh
  async initialize() {
    try {
      // Cargar Pushwoosh SDK
      const script = document.createElement('script');
      script.src = 'https://cdn.pushwoosh.com/webpush/v3/pushwoosh-service-worker.js';
      document.head.appendChild(script);

      await new Promise((resolve) => {
        script.onload = resolve;
      });

      // Inicializar Pushwoosh
      window.Pushwoosh = window.Pushwoosh || [];
      window.Pushwoosh.push(['init', {
        logLevel: 'error',
        applicationCode: this.pushwooshAppId,
        safariWebsitePushID: 'web.com.pushwoosh.ios',
        autoSubscribe: true
      }]);

      return true;
    } catch (error) {
      console.error('Error al inicializar Pushwoosh:', error);
      return false;
    }
  }

  // Solicitar permisos
  async requestPermission() {
    try {
      const isSubscribed = await window.Pushwoosh.isSubscribed();
      
      if (!isSubscribed) {
        await window.Pushwoosh.subscribe();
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
      const response = await fetch('https://cp.pushwoosh.com/json/1.3/createMessage', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          request: {
            application: this.pushwooshAppId,
            auth: 'TU_PUSHWOOSH_AUTH_TOKEN', // Obtener en Pushwoosh Dashboard
            notifications: [{
              send_date: 'now',
              content: message,
              data: data,
              chrome_web_icon: '/favicon.ico',
              chrome_web_badge: '/favicon.ico',
              chrome_web_image: '/favicon.ico',
              chrome_web_title: title
            }],
            filter: 'Administradores' // Filtro para administradores
          }
        })
      });

      return response.ok;
    } catch (error) {
      console.error('Error al enviar notificación:', error);
      return false;
    }
  }
} 