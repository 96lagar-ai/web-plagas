/* Solicitud pública de facturación sin cuenta. Solo crea; leer exige administrador. */
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js';
import { getFirestore, collection, addDoc, serverTimestamp } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js';
const form = document.getElementById('invoice-form');
const status = document.getElementById('invoice-status');
const fields = ['nombre','telefono','zona','direccion','rfc','razonSocial','regimenFiscal','codigoPostal','usoCfdi','correoFacturacion','notas'];
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (document.getElementById('inv-website').value) return;
  const last = Number(localStorage.getItem('copla-facturacion-ultimo') || 0);
  if (Date.now() - last < 10 * 60 * 1000) { status.textContent = 'Ya recibimos una solicitud reciente desde este navegador. Espera unos minutos si necesitas enviar otra.'; return; }
  const config = window.COPLA_FIREBASE_CONFIG;
  if (!config?.apiKey) { status.textContent = 'El formulario aún no está conectado. Contáctanos por WhatsApp.'; return; }
  const data = { requiereFactura: 'si', proximaVisita: '', estado: 'pendiente', fecha: serverTimestamp() };
  fields.forEach((f) => { data[f] = document.getElementById(`inv-${f}`).value.trim(); });
  status.textContent = 'Enviando…';
  try {
    const db = getFirestore(initializeApp(config));
    await addDoc(collection(db, 'solicitudes_facturacion'), data);
    localStorage.setItem('copla-facturacion-ultimo', String(Date.now()));
    form.reset(); status.textContent = 'Datos recibidos. Revisaremos tu solicitud de facturación.';
  } catch { status.textContent = 'No se pudieron enviar los datos. Inténtalo de nuevo o contáctanos por WhatsApp.'; }
});
