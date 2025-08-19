// Sistema de notificaciones push usando Web Push API (GRATIS)
export class PushNotificationService {
  constructor() {
    this.applicationServerKey = null;
    this.init();
  }

  // Inicializar el servicio
  async init() {
    try {
      // Obtener la clave pública VAPID del servidor
      const response = await fetch('/api/vapid-public-key');
      const data = await response.json();
      this.applicationServerKey = this.urlBase64ToUint8Array(data.publicKey);
    } catch (error) {
      console.error('Error al obtener clave VAPID:', error);
    }
  }

  // Convertir clave VAPID a formato requerido
  urlBase64ToUint8Array(base64String) {
    const padding = '='.repeat((4 - base64String.length % 4) % 4);
    const base64 = (base64String + padding)
      .replace(/-/g, '+')
      .replace(/_/g, '/');

    const rawData = window.atob(base64);
    const outputArray = new Uint8Array(rawData.length);

    for (let i = 0; i < rawData.length; ++i) {
      outputArray[i] = rawData.charCodeAt(i);
    }
    return outputArray;
  }

  // Solicitar permisos y registrar suscripción
  async requestNotificationPermission() {
    try {
      // Esperar a que se inicialice
      if (!this.applicationServerKey) {
        await this.init();
      }

      const permission = await Notification.requestPermission();
      
      if (permission === 'granted') {
        // Registrar el Service Worker
        const registration = await navigator.serviceWorker.register('/push-sw.js');
        
        // Esperar a que el Service Worker esté listo
        await navigator.serviceWorker.ready;
        
        // Crear suscripción
        const subscription = await registration.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: this.applicationServerKey
        });
        
        return subscription;
      }
      return null;
    } catch (error) {
      console.error('Error al solicitar permisos:', error);
      return null;
    }
  }

  // Enviar notificación a un suscriptor
  async sendNotification(subscription, payload) {
    try {
      const response = await fetch('/api/send-push', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          subscription: subscription,
          payload: payload
        })
      });
      
      return response.ok;
    } catch (error) {
      console.error('Error al enviar notificación:', error);
      return false;
    }
  }
}

// Función para generar claves VAPID (ejecutar una vez)
export const generateVAPIDKeys = async () => {
  const keyPair = await window.crypto.subtle.generateKey(
    {
      name: 'ECDSA',
      namedCurve: 'P-256'
    },
    true,
    ['sign', 'verify']
  );
  
  const publicKey = await window.crypto.subtle.exportKey('raw', keyPair.publicKey);
  const privateKey = await window.crypto.subtle.exportKey('pkcs8', keyPair.privateKey);
  
  return {
    publicKey: btoa(String.fromCharCode(...new Uint8Array(publicKey))),
    privateKey: btoa(String.fromCharCode(...new Uint8Array(privateKey)))
  };
}; 