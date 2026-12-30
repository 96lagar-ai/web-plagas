// Catálogo de Plagas: filtros, ficha y selección múltiple para el cotizador.
const selected=new Set();
const KEY={Cucarachas:'cucarachas',Chinches:'chinches',Alacranes:'alacranes',Hormigas:'hormigas','Arañas':'aranas',Mosquitos:'mosquitos',Moscas:'moscas',Termitas:'termitas',Roedores:'roedores',Pulgas:'pulgas'};
const cards=[...document.querySelectorAll('.pest-card')];
function updateSelection(){
 document.querySelector('#sel-count').textContent=selected.size;
 document.querySelector('#sel-list').textContent=selected.size?`(${[...selected].join(', ')})`:'';
 const q=selected.size?`?plagas=${encodeURIComponent([...selected].map(n=>KEY[n]||n).join(','))}`:'';
 document.querySelector('#cotizar-seleccion').href=`index.html${q}#cotizador`;
}
document.querySelectorAll('[data-filter]').forEach(btn=>btn.addEventListener('click',()=>{
 document.querySelectorAll('[data-filter]').forEach(b=>{b.setAttribute('aria-pressed','false');b.className='btn btn-outline';});
 btn.setAttribute('aria-pressed','true');btn.className='btn btn-green';
 cards.forEach(c=>c.hidden=btn.dataset.filter!=='todas'&&!c.dataset.categories.includes(btn.dataset.filter));
}));
cards.forEach(card=>{
 card.querySelector('[data-seleccionar]').addEventListener('click',e=>{
  const name=card.dataset.name;
  selected.has(name)?selected.delete(name):selected.add(name);
  e.currentTarget.setAttribute('aria-pressed',selected.has(name));
  e.currentTarget.textContent=selected.has(name)?'Seleccionada ✓':'Seleccionar';
  card.classList.toggle('selected',selected.has(name));updateSelection();
 });
 card.querySelector('[data-ver]').addEventListener('click',()=>{
  const f=document.querySelector('#ficha');f.hidden=false;
  document.querySelector('#ficha-nombre').textContent=card.dataset.name;
  document.querySelector('#ficha-refugio').textContent=card.dataset.refugio;
  document.querySelector('#ficha-senales').textContent=card.dataset.senales;
  document.querySelector('#ficha-temporada').textContent=card.dataset.temporada;
  document.querySelector('#ficha-cotizar').href=`index.html?plagas=${encodeURIComponent(KEY[card.dataset.name]||card.dataset.name)}#cotizador`;
  f.scrollIntoView({behavior:'smooth',block:'nearest'});
 });
});
updateSelection();
