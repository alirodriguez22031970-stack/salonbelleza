// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getMessaging, getToken, onMessage } from "firebase/messaging";

const firebaseConfig = {
  apiKey: "AIzaSyDnTys1gfgXaWAC_ewZTpVn5Nk2wJnE18A",
  authDomain: "valentinaa-beauty.firebaseapp.com",
  projectId: "valentinaa-beauty",
  storageBucket: "valentinaa-beauty.firebasestorage.app",
  messagingSenderId: "515107259959",
  appId: "1:515107259959:web:c785834f557f385b28e1b2"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const messaging = getMessaging(app);

// Función para solicitar permisos y obtener token FCM
export const requestNotificationPermission = async () => {
  try {
    const permission = await Notification.requestPermission();
    if (permission === 'granted') {
      const token = await getToken(messaging, {
        vapidKey: 'BCrm4sdIpaDhaANF_NcYPhB_agb8oXrdr-BZ3F4ou-BNdhdqDoocR8sCbV0lr5OKP9T8h8J3GZ7U_4_Ap7e9Ao0'
      });
      console.log('Token FCM:', token);
      return token;
    }
    return null;
  } catch (error) {
    console.error('Error obteniendo token FCM:', error);
    return null;
  }
};

// Función para manejar notificaciones en primer plano
export const onMessageListener = () => {
  return new Promise((resolve) => {
    onMessage(messaging, (payload) => {
      console.log('Notificación recibida en primer plano:', payload);
      resolve(payload);
    });
  });
}; 