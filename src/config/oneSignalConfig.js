// Configuración de OneSignal
export const ONESIGNAL_CONFIG = {
  // App ID de OneSignal
  APP_ID: "594a90df-ceaa-4c4f-9f91-fcae2508e702",
  
  // REST API Key (obtener desde OneSignal Dashboard)
  // Ve a: Settings > Keys & IDs > REST API Key
  REST_API_KEY: "TU_REST_API_KEY_AQUI",
  
  // Configuración del sitio web
  WEBSITE_URL: "https://valentinaa-beauty.web.app",
  ADMIN_URL: "https://valentinaa-beauty.web.app/admin",
  
  // Configuración de notificaciones
  NOTIFICATION_CONFIG: {
    headings: {
      en: "Nueva Cita - Valentina Beauty",
      es: "Nueva Cita - Valentina Beauty"
    },
    chrome_web_icon: "https://valentinaa-beauty.web.app/favicon.ico",
    included_segments: ["Subscribed Users"],
    excluded_segments: [],
    data: {
      type: "nueva_cita"
    }
  }
};

// Función para enviar notificación usando API REST
export const sendOneSignalNotification = async (citaData) => {
  try {
    const response = await fetch('https://onesignal.com/api/v1/notifications', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Basic ${ONESIGNAL_CONFIG.REST_API_KEY}`
      },
      body: JSON.stringify({
        app_id: ONESIGNAL_CONFIG.APP_ID,
        ...ONESIGNAL_CONFIG.NOTIFICATION_CONFIG,
        contents: { 
          en: `${citaData.nombre} - ${citaData.fecha} ${citaData.hora}`,
          es: `${citaData.nombre} - ${citaData.fecha} ${citaData.hora}`
        },
        url: ONESIGNAL_CONFIG.ADMIN_URL,
        data: {
          ...ONESIGNAL_CONFIG.NOTIFICATION_CONFIG.data,
          citaData: citaData
        }
      })
    });

    if (response.ok) {
      console.log('Notificación enviada via API REST');
      return true;
    } else {
      console.error('Error enviando notificación:', response.status);
      return false;
    }
  } catch (error) {
    console.error('Error enviando notificación OneSignal:', error);
    return false;
  }
}; 