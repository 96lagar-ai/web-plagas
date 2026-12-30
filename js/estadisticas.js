/* Estadística agregada del cotizador: sin nombre, dirección ni coordenadas. */
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js';
import { getFirestore, collection, addDoc, serverTimestamp } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js';
window.addEventListener('copla:cotizacion', async (event) => {
  const config = window.COPLA_FIREBASE_CONFIG;
  if (!config?.apiKey) return;
  const last = Number(localStorage.getItem('copla-estadistica-ultima') || 0);
  if (Date.now() - last < 60 * 1000) return;
  try {
    const db = getFirestore(initializeApp(config, 'copla-estadisticas'));
    await addDoc(collection(db, 'estadisticas_cotizador'), { ...event.detail, fecha: serverTimestamp() });
    localStorage.setItem('copla-estadistica-ultima', String(Date.now()));
  } catch { /* La cotización del cliente nunca depende de la estadística. */ }
});
