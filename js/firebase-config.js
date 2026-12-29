// Configuración pública de la app web de Firebase existente.
// TODO-LUIS: copiar apiKey desde el index.html anterior de web-plagas-main.
// No es una contraseña de administrador; la seguridad real está en las reglas de Firestore.
window.COPLA_FIREBASE_CONFIG = {
  apiKey: '',
  authDomain: 'web-exterminador.firebaseapp.com',
  projectId: 'web-exterminador',
  storageBucket: 'web-exterminador.firebasestorage.app',
  messagingSenderId: '487628726659',
  appId: '1:487628726659:web:576a3df97d132c69a096b6',
  measurementId: 'G-76HRMWFQEJ'
};

// TODO-LUIS: actualizar cuando cambie el perfil de Google o conectar Places API.
// Dato confirmado en captura del 2026-12-29.
window.COPLA_GOOGLE_REVIEWS = {
  average: 4.9,
  count: 45,
  url: 'https://maps.app.goo.gl/eN7FRjRAnjqSqHeg8'
};
