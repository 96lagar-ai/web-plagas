/* Panel privado COPLA.
   Seguridad: Firebase Authentication + reglas de Firestore con correos administradores.
   Ocultar esta página no protege los datos; las reglas son la protección real. */
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js';
import {
  getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut,
  sendPasswordResetEmail, setPersistence, browserLocalPersistence
} from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js';
import {
  getFirestore, collection, doc, addDoc, setDoc, updateDoc, deleteDoc, getDocs,
  query, orderBy, limit, serverTimestamp
} from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js';

const $ = (id) => document.getElementById(id);
const loginSection = $('panel-login'), appSection = $('panel-app');
const loginStatus = $('login-status'), panelStatus = $('panel-status');
const clientFields = ['nombre','telefono','zona','direccion','requiereFactura','rfc','razonSocial','regimenFiscal','codigoPostal','usoCfdi','correoFacturacion','proximaVisita','notas'];
let auth, db, currentUser = null, clients = [], selectedClient = null;

function status(message) { panelStatus.textContent = message; }
function text(value) { return String(value ?? '').trim(); }
function dateValue(value) {
  if (!value) return null;
  if (typeof value.toDate === 'function') return value.toDate();
  // Las fechas de inputs se guardan como YYYY-MM-DD. Interpretarlas al mediodía
  // local evita que UTC las muestre un día antes en México.
  const plainDate = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value));
  const d = plainDate
    ? new Date(Number(plainDate[1]), Number(plainDate[2]) - 1, Number(plainDate[3]), 12)
    : new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
}
function todayInputValue() {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}
function fmtDate(value) {
  const d = dateValue(value); return d ? d.toLocaleDateString('es-MX') : 'Sin fecha';
}
function make(tag, content, className) {
  const el = document.createElement(tag);
  if (content !== undefined) el.textContent = content;
  if (className) el.className = className;
  return el;
}
function empty(container, message) { container.replaceChildren(make('p', message, 'help')); }
function button(label, handler, className = 'btn btn-ghost btn-dark btn-small') {
  const b = make('button', label, className); b.type = 'button'; b.addEventListener('click', handler); return b;
}
async function audit(accion, entidad, entidadId, detalle) {
  if (!currentUser) return;
  await addDoc(collection(db, 'auditoria'), {
    accion, entidad, entidadId: entidadId || '', detalle: text(detalle).slice(0, 500),
    usuarioUid: currentUser.uid, usuarioEmail: currentUser.email || '', fecha: serverTimestamp()
  });
}
async function loadCollection(name, orderField, max = 500) {
  const snap = await getDocs(query(collection(db, name), orderBy(orderField, 'desc'), limit(max)));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

function renderSummary(requests, stats, reviews) {
  const pending = requests.filter((r) => r.estado !== 'atendida').length;
  const box = $('summary-list');
  box.replaceChildren(
    make('p', `Clientes registrados: ${clients.length}`),
    make('p', `Solicitudes de facturación pendientes: ${pending}`),
    make('p', `Cotizaciones registradas: ${stats.length}`),
    make('p', `Reseñas del sitio: ${reviews.length}`)
  );
}
function clientLabel(c) {
  return [c.nombre || 'Sin nombre', c.zona, c.telefono].filter(Boolean).join(' · ');
}
function renderRemindersAndInactive() {
  const today = new Date(); today.setHours(0,0,0,0);
  const limitDate = new Date(today); limitDate.setDate(limitDate.getDate() + 14);
  const reminders = clients.filter((c) => {
    const d = dateValue(c.proximaVisita); return d && d <= limitDate;
  }).sort((a,b) => dateValue(a.proximaVisita) - dateValue(b.proximaVisita));
  const rBox = $('reminders-list');
  if (!reminders.length) empty(rBox, 'No hay visitas vencidas ni próximas en 14 días.');
  else rBox.replaceChildren(...reminders.map((c) => {
    const row = make('div', '', 'panel-row');
    row.append(make('span', `${fmtDate(c.proximaVisita)} — ${clientLabel(c)}`), button('Abrir', () => selectClient(c)));
    return row;
  }));

  const sixMonthsAgo = new Date(today); sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
  const inactive = clients.filter((c) => {
    const d = dateValue(c.actualizadoEn || c.creadoEn); return d && d < sixMonthsAgo;
  });
  const iBox = $('inactive-list');
  if (!inactive.length) empty(iBox, 'Ningún cliente lleva más de 6 meses sin actualización.');
  else iBox.replaceChildren(...inactive.map((c) => {
    const row = make('div', '', 'panel-row');
    row.append(
      make('span', `${clientLabel(c)} — última actualización ${fmtDate(c.actualizadoEn || c.creadoEn)}. ¿Deseas eliminarlo?`),
      button('Revisar', () => selectClient(c))
    );
    return row;
  }));
}
function renderClients() {
  const q = text($('client-search').value).toLowerCase();
  const visible = clients.filter((c) => !q || [c.nombre,c.telefono,c.zona,c.rfc].join(' ').toLowerCase().includes(q));
  const box = $('clients-list');
  if (!visible.length) { empty(box, 'No hay clientes que coincidan.'); return; }
  box.replaceChildren(...visible.map((c) => {
    const row = make('div', '', 'panel-row');
    const details = [
      clientLabel(c),
      c.requiereFactura === 'si' ? 'Factura: sí' : 'Factura: no',
      c.proximaVisita ? `Próxima visita: ${fmtDate(c.proximaVisita)}` : ''
    ].filter(Boolean).join(' — ');
    row.append(make('span', details), button('Abrir', () => selectClient(c)));
    return row;
  }));
}
function resetClientForm() {
  $('client-form').reset(); $('client-id').value = ''; selectedClient = null;
  $('client-form-title').textContent = 'Nuevo cliente';
  $('client-delete').hidden = true; $('services-section').hidden = true;
}
async function selectClient(client) {
  selectedClient = client; $('client-id').value = client.id;
  clientFields.forEach((f) => {
    const el = $(`client-${f}`); const val = client[f] || (f === 'requiereFactura' ? 'no' : '');
    if (el.tagName === 'SELECT' && val && ![...el.options].some(o => o.value === val)) el.add(new Option(val, val));
    el.value = val;
  });
  $('client-form-title').textContent = `Editar cliente: ${client.nombre || ''}`;
  $('client-delete').hidden = false; $('services-section').hidden = false;
  $('service-fecha').value = todayInputValue();
  await loadServices();
  $('client-form-title').scrollIntoView({ behavior: 'smooth', block: 'start' });
}
async function loadServices() {
  if (!selectedClient) return;
  const box = $('services-list');
  try {
    const snap = await getDocs(query(collection(db, 'clientes', selectedClient.id, 'servicios'), orderBy('fecha', 'desc'), limit(100)));
    const services = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    if (!services.length) { empty(box, 'Este cliente aún no tiene servicios registrados.'); return; }
    box.replaceChildren(...services.map((s) => {
      const row = make('div', '', 'panel-row');
      const amount = Number(s.monto || 0).toLocaleString('es-MX', { style: 'currency', currency: 'MXN' });
      row.append(make('span', `${fmtDate(s.fecha)} — ${s.plagas || 'Servicio'} — ${amount} — ${s.medioPago || 'pago sin registrar'}${s.descripcion ? ` — ${s.descripcion}` : ''}`));
      row.append(button('Eliminar', async () => {
        if (!confirm('¿Eliminar este servicio?')) return;
        await deleteDoc(doc(db, 'clientes', selectedClient.id, 'servicios', s.id));
        await audit('eliminar', 'servicio', s.id, `${selectedClient.nombre || ''} ${s.fecha || ''}`);
        status('Servicio eliminado.'); await loadServices(); await loadAudit();
      }, 'btn btn-danger btn-small'));
      return row;
    }));
  } catch (error) { empty(box, 'No se pudieron cargar los servicios. Revisa las reglas de Firestore.'); }
}
function renderRequests(requests) {
  const box = $('requests-list');
  const pending = requests.filter((r) => r.estado !== 'atendida');
  if (!pending.length) { empty(box, 'No hay solicitudes pendientes.'); return; }
  box.replaceChildren(...pending.map((r) => {
    const row = make('div', '', 'panel-row panel-row-stack');
    row.append(make('span', `${r.nombre || 'Sin nombre'} · ${r.telefono || ''} · RFC ${r.rfc || ''} · ${r.zona || ''}`));
    const actions = make('div', '', 'panel-actions');
    actions.append(button('Convertir en cliente', async () => {
      const data = {};
      clientFields.forEach((f) => { data[f] = r[f] || (f === 'requiereFactura' ? 'si' : ''); });
      data.origen = 'formulario-facturacion'; data.creadoPor = currentUser.email || currentUser.uid;
      data.actualizadoPor = data.creadoPor; data.creadoEn = serverTimestamp(); data.actualizadoEn = serverTimestamp();
      const ref = await addDoc(collection(db, 'clientes'), data);
      await updateDoc(doc(db, 'solicitudes_facturacion', r.id), { estado: 'atendida', clienteId: ref.id, atendidaPor: currentUser.email || currentUser.uid, atendidaEn: serverTimestamp() });
      await audit('crear', 'cliente', ref.id, `Desde solicitud de facturación: ${r.nombre || ''}`);
      status('Solicitud convertida en cliente.'); await loadAll();
    }));
    actions.append(button('Marcar atendida', async () => {
      await updateDoc(doc(db, 'solicitudes_facturacion', r.id), { estado: 'atendida', atendidaPor: currentUser.email || currentUser.uid, atendidaEn: serverTimestamp() });
      await audit('actualizar', 'solicitud_facturacion', r.id, r.nombre || '');
      status('Solicitud marcada como atendida.'); await loadAll();
    }));
    row.append(actions); return row;
  }));
}
function countBy(items, getter) {
  const map = new Map();
  items.forEach((item) => { const k = getter(item) || 'Sin dato'; map.set(k, (map.get(k) || 0) + 1); });
  return [...map.entries()].sort((a,b) => b[1] - a[1]);
}
function renderStats(stats) {
  const box = $('stats-list');
  if (!stats.length) { empty(box, 'Todavía no hay cotizaciones registradas. Se guardan solo datos agregados, sin nombre, dirección ni coordenadas.'); return; }
  const automatic = stats.filter((s) => !s.revisionManual && Number(s.rangoMax) > 0);
  const avgMax = automatic.length ? Math.round(automatic.reduce((sum,s) => sum + Number(s.rangoMax || 0), 0) / automatic.length) : 0;
  const lines = [
    `Total: ${stats.length}`,
    `Revisión manual: ${stats.filter((s) => s.revisionManual).length}`,
    `Promedio del máximo estimado: $${avgMax.toLocaleString('es-MX')} MXN`,
    `Por área: ${countBy(stats, (s) => s.area).map(([k,v]) => `${k} ${v}`).join(', ')}`,
    `Por inmueble: ${countBy(stats, (s) => s.tipoInmueble).map(([k,v]) => `${k} ${v}`).join(', ')}`,
    `Plagas: ${countBy(stats.flatMap((s) => Array.isArray(s.plagas) ? s.plagas : []), (p) => p).map(([k,v]) => `${k} ${v}`).join(', ')}`
  ];
  box.replaceChildren(...lines.map((line) => make('p', line)));
}
function renderReviews(reviews) {
  const box = $('reviews-list');
  if (!reviews.length) { empty(box, 'No hay reseñas del sitio.'); return; }
  box.replaceChildren(...reviews.map((r) => {
    const row = make('div', '', 'panel-row panel-row-stack');
    row.append(make('span', `${'★'.repeat(Number(r.estrellas || 0))} ${r.texto || ''} — ${r.nombre || 'Anónimo'} · ${fmtDate(r.timestamp)}`));
    row.append(button('Eliminar reseña', async () => {
      if (!confirm('¿Eliminar esta reseña del sitio?')) return;
      await deleteDoc(doc(db, 'resenas', r.id));
      await audit('eliminar', 'resena', r.id, r.texto || '');
      status('Reseña eliminada.'); await loadAll();
    }, 'btn btn-danger btn-small'));
    return row;
  }));
}
async function loadAudit() {
  const box = $('audit-list');
  try {
    const items = await loadCollection('auditoria', 'fecha', 50);
    if (!items.length) { empty(box, 'Sin movimientos registrados.'); return; }
    box.replaceChildren(...items.map((a) => make('p', `${fmtDate(a.fecha)} — ${a.usuarioEmail || a.usuarioUid} — ${a.accion} ${a.entidad}: ${a.detalle || a.entidadId}`)));
  } catch { empty(box, 'No se pudo cargar la auditoría.'); }
}
async function loadAll() {
  status('Cargando datos…');
  try {
    const [clientData, requests, stats, reviews] = await Promise.all([
      loadCollection('clientes', 'actualizadoEn'),
      loadCollection('solicitudes_facturacion', 'fecha'),
      loadCollection('estadisticas_cotizador', 'fecha'),
      loadCollection('resenas', 'timestamp', 100)
    ]);
    clients = clientData;
    renderSummary(requests, stats, reviews); renderClients(); renderRemindersAndInactive();
    renderRequests(requests); renderStats(stats); renderReviews(reviews); await loadAudit();
    status('Datos cargados.');
  } catch (error) {
    status('Sesión iniciada, pero Firestore rechazó la lectura. Revisa que tu correo esté como administrador en firestore.rules y que las reglas estén publicadas.');
  }
}

function exportClients() {
  const headers = ['nombre','telefono','zona','direccion','requiereFactura','rfc','razonSocial','regimenFiscal','codigoPostal','usoCfdi','correoFacturacion','proximaVisita','notas'];
  const escape = (v) => `"${String(v ?? '').replaceAll('"', '""')}"`;
  const csv = '\ufeff' + [headers.join(','), ...clients.map((c) => headers.map((h) => escape(c[h])).join(','))].join('\n');
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  const a = document.createElement('a'); a.href = url; a.download = 'clientes-copla.csv'; a.click();
  URL.revokeObjectURL(url);
}

async function init() {
  const config = window.COPLA_FIREBASE_CONFIG;
  if (!config?.apiKey) { loginStatus.textContent = 'Falta la apiKey de Firebase en js/firebase-config.js.'; return; }
  const app = initializeApp(config); auth = getAuth(app); db = getFirestore(app);
  await setPersistence(auth, browserLocalPersistence).catch(() => {});

  $('login-form').addEventListener('submit', async (event) => {
    event.preventDefault(); loginStatus.textContent = 'Entrando…';
    try { await signInWithEmailAndPassword(auth, text($('login-email').value), $('login-password').value); }
    catch (error) {
      const mensajes = {
        'auth/invalid-credential': 'Correo o contraseña incorrectos.',
        'auth/wrong-password': 'Contraseña incorrecta.',
        'auth/user-not-found': 'Ese correo no existe en Firebase Authentication.',
        'auth/invalid-email': 'El correo no tiene un formato válido.',
        'auth/operation-not-allowed': 'El acceso con correo y contraseña no está habilitado en Firebase Authentication.',
        'auth/unauthorized-domain': 'Este dominio no está autorizado en Firebase Authentication.',
        'auth/network-request-failed': 'No hubo conexión con Firebase. Revisa tu internet.',
        'auth/too-many-requests': 'Demasiados intentos. Espera unos minutos.',
        'auth/user-disabled': 'Esta cuenta está deshabilitada en Firebase.'
      };
      loginStatus.textContent = `${mensajes[error.code] || 'No se pudo entrar.'} (${error.code || 'sin código'})`;
    }
  });
  $('reset-password').addEventListener('click', async () => {
    const email = text($('login-email').value);
    if (!email) { loginStatus.textContent = 'Escribe tu correo primero.'; return; }
    try { await sendPasswordResetEmail(auth, email); loginStatus.textContent = 'Si la cuenta existe, Firebase enviará el correo de recuperación.'; }
    catch { loginStatus.textContent = 'No se pudo enviar la recuperación.'; }
  });
  $('logout').addEventListener('click', () => signOut(auth));
  $('client-search').addEventListener('input', renderClients);
  $('client-reset').addEventListener('click', resetClientForm);
  $('export-clients').addEventListener('click', exportClients);

  $('client-form').addEventListener('submit', async (event) => {
    event.preventDefault();
    const id = $('client-id').value;
    const data = {}; clientFields.forEach((f) => { data[f] = text($(`client-${f}`).value); });
    data.actualizadoPor = currentUser.email || currentUser.uid; data.actualizadoEn = serverTimestamp();
    try {
      if (id) {
        await updateDoc(doc(db, 'clientes', id), data);
        await audit('modificar', 'cliente', id, data.nombre);
        status('Cliente actualizado.');
      } else {
        data.origen = 'panel'; data.creadoPor = data.actualizadoPor; data.creadoEn = serverTimestamp();
        const ref = await addDoc(collection(db, 'clientes'), data);
        await audit('crear', 'cliente', ref.id, data.nombre);
        status('Cliente creado.');
      }
      resetClientForm(); await loadAll();
    } catch { status('No se pudo guardar el cliente. Revisa permisos en Firestore.'); }
  });

  $('client-delete').addEventListener('click', async () => {
    if (!selectedClient || !confirm(`¿Eliminar a ${selectedClient.nombre || 'este cliente'} y sus servicios?`)) return;
    try {
      const services = await getDocs(collection(db, 'clientes', selectedClient.id, 'servicios'));
      await Promise.all(services.docs.map((d) => deleteDoc(d.ref)));
      await deleteDoc(doc(db, 'clientes', selectedClient.id));
      await audit('eliminar', 'cliente', selectedClient.id, selectedClient.nombre || '');
      resetClientForm(); status('Cliente eliminado.'); await loadAll();
    } catch { status('No se pudo eliminar el cliente.'); }
  });

  $('service-form').addEventListener('submit', async (event) => {
    event.preventDefault(); if (!selectedClient) return;
    const data = {
      fecha: $('service-fecha').value, plagas: text($('service-plagas').value),
      monto: Number($('service-monto').value || 0), medioPago: $('service-medioPago').value,
      proximaVisita: $('service-proximaVisita').value, descripcion: text($('service-descripcion').value),
      creadoPor: currentUser.email || currentUser.uid, creadoEn: serverTimestamp()
    };
    try {
      const ref = await addDoc(collection(db, 'clientes', selectedClient.id, 'servicios'), data);
      if (data.proximaVisita) await updateDoc(doc(db, 'clientes', selectedClient.id), { proximaVisita: data.proximaVisita, actualizadoPor: data.creadoPor, actualizadoEn: serverTimestamp() });
      await audit('crear', 'servicio', ref.id, `${selectedClient.nombre || ''} ${data.fecha}`);
      event.target.reset(); $('service-fecha').value = todayInputValue();
      status('Servicio registrado.'); await loadServices(); await loadAll();
    } catch { status('No se pudo guardar el servicio.'); }
  });

  onAuthStateChanged(auth, async (user) => {
    currentUser = user;
    loginSection.hidden = Boolean(user); appSection.hidden = !user;
    if (user) { $('panel-user').textContent = user.email || user.uid; await loadAll(); }
  });
}
init();
