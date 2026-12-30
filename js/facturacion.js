/* Solicitud pública de facturación sin cuenta. Solo crea; leer exige administrador. */
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js';
import { getFirestore, collection, addDoc, serverTimestamp } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js';
const form = document.getElementById('invoice-form');
const status = document.getElementById('invoice-status');
const fields = ['nombre','telefono','zona','direccion','rfc','razonSocial','regimenFiscal','codigoPostal','usoCfdi','correoFacturacion','notas'];
form.addEventListener('submit', async (event) => {
  form.classList.add('show-invalid');
  if (!form.checkValidity()) { event.preventDefault(); form.reportValidity(); return; }
  event.preventDefault();
  if (document.getElementById('inv-website').value) return;
  const last = Number(localStorage.getItem('copla-facturacion-ultimo') || 0);
  if (Date.now() - last < 10 * 60 * 1000) { status.textContent = 'Ya recibimos una solicitud reciente desde este navegador. Espera unos minutos si necesitas enviar otra.'; return; }
  const config = window.COPLA_FIREBASE_CONFIG;
  if (!config?.apiKey) { status.textContent = 'El formulario aún no está conectado. Contáctanos por WhatsApp.'; return; }
  const data = { requiereFactura: 'si', proximaVisita: '', estado: 'pendiente', fecha: serverTimestamp() };
  fields.forEach((f) => { data[f] = document.getElementById(`inv-${f}`).value.trim(); });
  data.rfc = data.rfc.toUpperCase();
  data.telefono = data.telefono.replace(/[^0-9+]/g, '');
  const errores = [];
  if (data.telefono.replace(/\D/g, '').length < 7) errores.push('teléfono');
  if (!/^[A-ZÑ&]{3,4}[0-9]{6}[A-Z0-9]{3}$/.test(data.rfc)) errores.push('RFC');
  if (!/^[0-9]{5}$/.test(data.codigoPostal)) errores.push('código postal');
  if (data.razonSocial.length < 2) errores.push('nombre o razón social');
  if (data.regimenFiscal.length < 2) errores.push('régimen fiscal');
  if (data.usoCfdi.length < 2) errores.push('uso CFDI');
  if (errores.length) { status.textContent = `Revisa: ${errores.join(', ')}.`; return; }
  status.textContent = 'Enviando…';
  try {
    const db = getFirestore(initializeApp(config));
    const ref = await addDoc(collection(db, 'solicitudes_facturacion'), data);
    localStorage.setItem('copla-facturacion-ultimo', String(Date.now()));
    form.reset(); form.classList.remove('show-invalid');
    status.textContent = `Datos recibidos. Tu referencia es ${ref.id.slice(-6).toUpperCase()}. Revisaremos tu solicitud de facturación.`;
    if (new URLSearchParams(location.search).has('modal')) {
      setTimeout(() => parent.postMessage('copla-facturacion-enviada', location.origin), 1600);
    }
  } catch { status.textContent = 'No se pudieron enviar los datos. Inténtalo de nuevo o contáctanos por WhatsApp.'; }
});
