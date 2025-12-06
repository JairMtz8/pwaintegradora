// =============================
//  CONFIGURACIÓN DE FIREBASE
// =============================
firebase.initializeApp({
  apiKey: "AIzaSyBIwXyfVtegK6xiJq81aO3S7GjJyNYf3Po",
  authDomain: "fir-3e617.firebaseapp.com",
  projectId: "fir-3e617",
  messagingSenderId: "37080394932",
  appId: "1:37080394932:web:3be6f91fde3e279928bbe1"
});

// Inicializar Firebase Messaging (modo compat)
const messaging = firebase.messaging();


// =============================
//  REGISTRO DEL SW PARA MESSAGING
// =============================
//
// GitHub Pages NO usa "/" como raíz del proyecto.
// Tu proyecto vive en:
//
//   https://genozidadan.github.io/pwa-narvaez-hoteles-front/
//
// Por eso el SW debe registrarse con RUTA ABSOLUTA al repositorio.
//

if ("serviceWorker" in navigator) {
  navigator.serviceWorker
    .register("/pwa-narvaez-hoteles-front/firebase-messaging-sw.js")
    .then(reg => {
      console.log("✔ Firebase Messaging SW registrado:", reg);

      // Indicarle a Firebase que DEBE usar este SW,
      // de lo contrario intenta registrar uno por defecto y da error 404.
      messaging.useServiceWorker(reg);

      // Obtener token FCM
      return messaging.getToken({
        vapidKey:
          "BCFr7D1TR67Ja2cvcZoIeX-c46t8Ichtj9nKKVmmw9rtD1lXuXKHSCReLqpb5U4u7kdleT5cZjOPLteVMueKIIY"
      });
    })
    .then(token => {
      console.log("📨 TOKEN FCM:", token);

      // Aquí no guardamos el token — ese proceso lo haces tú en home.js
      // Solo devolvemos el token si se necesita en tiempo real.

      window.FCM_TOKEN = token;
    })
    .catch(err => {
      console.error("❌ Error registrando el SW de Firebase:", err);
    });
}


// =============================
//  NOTIFICACIÓN EN PRIMER PLANO
// =============================
messaging.onMessage(payload => {
  console.log("📩 Notificación en foreground:", payload);

  // Ejemplo de pop-up usando SweetAlert (si existe)
  if (window.Swal) {
    Swal.fire({
      icon: "info",
      title: payload.data.title,
      text: payload.data.body,
      timer: 3000
    });
  } else {
    alert(payload.data.title + "\n\n" + payload.data.body);
  }
});
