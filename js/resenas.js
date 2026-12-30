// Reseñas propias en Firebase + promedio combinado ponderado con Google.
// REGLA: todo texto del visitante se inserta con textContent, nunca como HTML. Ver REGLAS.md, sección 7.
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js';
import {
  getFirestore, collection, addDoc, getDocs, query, orderBy, limit,
  serverTimestamp, getAggregateFromServer, count, sum
} from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js';

const lista = document.getElementById('lista-resenas');
const promedio = document.getElementById('promedio-combinado');
const total = document.getElementById('total-combinado');
const form = document.getElementById('resena-form');
const estado = document.getElementById('resena-estado');
const config = window.COPLA_FIREBASE_CONFIG;
const google = window.COPLA_GOOGLE_REVIEWS || { average: 0, count: 0 };
let db;

function mensaje(texto) {
  document.querySelector('.reviews-controls').hidden = true;
  lista.replaceChildren();
  const p = document.createElement('p');
  p.className = 'help';
  p.textContent = texto;
  lista.appendChild(p);
}

function estrellas(valor) {
  const n = Math.max(0, Math.min(5, Math.round(Number(valor) || 0)));
  return '★'.repeat(n) + '☆'.repeat(5 - n);
}

function fechaTexto(resena) {
  if (typeof resena.fecha === 'string') return resena.fecha;
  const fecha = resena.timestamp?.toDate?.();
  return fecha ? fecha.toLocaleDateString('es-MX') : '';
}

function tarjeta(resena) {
  const article = document.createElement('article');
  article.className = 'review-card';

  const source = document.createElement('span');
  source.className = 'review-source';
  source.textContent = 'Reseña de la página';

  const stars = document.createElement('strong');
  stars.className = 'review-stars';
  stars.textContent = estrellas(resena.estrellas);
  stars.setAttribute('aria-label', `${Number(resena.estrellas) || 0} de 5 estrellas`);

  const text = document.createElement('p');
  text.textContent = String(resena.texto || '');

  const meta = document.createElement('p');
  meta.className = 'help';
  meta.textContent = [resena.nombre || 'Cliente anónimo', resena.zona, resena.servicio, fechaTexto(resena)]
    .filter(Boolean).join(' · ');

  article.append(source, stars, text, meta);
  return article;
}

async function cargar() {
  if (!config?.apiKey) {
    mensaje('Falta copiar la apiKey de Firebase en js/firebase-config.js para cargar las reseñas.');
    promedio.textContent = `★ ${google.average.toFixed(1)}`;
    total.textContent = `${google.count} opiniones en Google`;
    return;
  }

  try {
    if (!db) db = getFirestore(initializeApp(config));
    const resenasRef = collection(db, 'resenas');
    const [recientes, agregado] = await Promise.all([
      getDocs(query(resenasRef, orderBy('timestamp', 'desc'), limit(20))),
      getAggregateFromServer(resenasRef, {
        total: count(),
        suma: sum('estrellas')
      })
    ]);

    lista.replaceChildren();
    document.querySelector('.reviews-controls').hidden = recientes.size < 2;
    if (recientes.empty) mensaje('Sé la primera persona en compartir tu experiencia en la página.');
    recientes.forEach((doc) => lista.appendChild(tarjeta(doc.data())));

    const propias = agregado.data().total || 0;
    const sumaPropias = agregado.data().suma || 0;
    const totalOpiniones = propias + google.count;
    const combinado = totalOpiniones
      ? (sumaPropias + google.average * google.count) / totalOpiniones
      : 0;
    promedio.textContent = totalOpiniones ? `★ ${combinado.toFixed(1)}` : '★ —';
    total.textContent = totalOpiniones
      ? `${totalOpiniones} opiniones combinadas · Google: ${google.count} · Página: ${propias}`
      : 'Aún no hay opiniones';
  } catch (error) {
    console.error('Error al cargar reseñas:', error);
    mensaje('No se pudieron cargar las reseñas de la página en este momento.');
    promedio.textContent = `★ ${google.average.toFixed(1)}`;
    total.textContent = `${google.count} opiniones en Google`;
  }
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const datos = new FormData(form);
  if (datos.get('sitio')) return; // Trampa simple contra bots.

  const ultimoEnvio = Number(localStorage.getItem('copla-ultima-resena') || 0);
  if (Date.now() - ultimoEnvio < 10 * 60 * 1000) {
    estado.textContent = 'Ya publicaste una reseña hace poco. Espera unos minutos para enviar otra.';
    return;
  }
  if (!config?.apiKey) {
    estado.textContent = 'Falta conectar Firebase para publicar reseñas.';
    return;
  }

  const boton = form.querySelector('button[type="submit"]');
  boton.disabled = true;
  estado.textContent = 'Publicando…';
  try {
    if (!db) db = getFirestore(initializeApp(config));
    await addDoc(collection(db, 'resenas'), {
      nombre: String(datos.get('nombre') || '').trim().slice(0, 60),
      zona: String(datos.get('zona') || '').trim().slice(0, 60),
      servicio: String(datos.get('servicio') || '').trim().slice(0, 80),
      texto: String(datos.get('texto') || '').trim().slice(0, 800),
      estrellas: Number(datos.get('estrellas')),
      timestamp: serverTimestamp()
    });
    localStorage.setItem('copla-ultima-resena', String(Date.now()));
    form.reset();
    estado.textContent = 'Gracias. Tu reseña ya quedó publicada.';
    await cargar();
  } catch (error) {
    console.error('Error al publicar reseña:', error);
    estado.textContent = 'No se pudo publicar. Inténtalo de nuevo.';
  } finally {
    boton.disabled = false;
  }
});

// Carrusel accesible: controles manuales, pausa y respeto a movimiento reducido.
const pausa = document.getElementById('resenas-pausa');
let pausado = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function pintarPausa() {
  pausa.textContent = pausado ? 'Reanudar' : 'Pausar';
  pausa.setAttribute('aria-pressed', String(pausado));
}
function mover(direccion) {
  const tarjetaAncho = lista.querySelector('.review-card')?.offsetWidth || 320;
  lista.scrollBy({ left: direccion * (tarjetaAncho + 16), behavior: pausado ? 'auto' : 'smooth' });
}
document.getElementById('resenas-anterior').addEventListener('click', () => mover(-1));
document.getElementById('resenas-siguiente').addEventListener('click', () => mover(1));
pausa.addEventListener('click', () => { pausado = !pausado; pintarPausa(); });
lista.addEventListener('mouseenter', () => { lista.dataset.hover = '1'; });
lista.addEventListener('mouseleave', () => { delete lista.dataset.hover; });
lista.addEventListener('focusin', () => { lista.dataset.hover = '1'; });
lista.addEventListener('focusout', () => { delete lista.dataset.hover; });
setInterval(() => {
  if (pausado || lista.dataset.hover || document.hidden) return;
  if (lista.scrollLeft + lista.clientWidth >= lista.scrollWidth - 8) {
    lista.scrollTo({ left: 0, behavior: 'smooth' });
  } else {
    mover(1);
  }
}, 6000);
pintarPausa();
cargar();
