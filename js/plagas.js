// Catálogo de Plagas: tocar tarjeta despliega ficha; botón + agrega al simulador.
const selected=new Set();
const KEY={Cucarachas:'cucarachas',Chinches:'chinches',Alacranes:'alacranes',Hormigas:'hormigas','Arañas':'aranas',Mosquitos:'mosquitos',Moscas:'moscas',Termitas:'termitas',Roedores:'roedores',Pulgas:'pulgas'};
const INFO={
Cucarachas:{familia:'Rastreros · Blattodea',grupo:'rastreros',cientifico:'Periplaneta americana / Blattella germanica',habitat:'Cocina, baños, drenajes, motores de aparatos y grietas cálidas y húmedas.',caracteristicas:'Cuerpo ovalado y aplanado, antenas largas; la alemana es pequeña y café claro, la americana grande y rojiza.',alimentacion:'Restos de comida, grasa, papel, pegamento y materia orgánica.',riesgo:'Pueden contaminar alimentos y superficies; sus restos agravan alergias y asma en personas sensibles.',reproduccion:'Ponen ootecas con varias crías; en calor y humedad el ciclo se acelera y la población crece rápido.'},
Chinches:{familia:'Picadores · Cimicidae',grupo:'picadores',cientifico:'Cimex lectularius',habitat:'Colchones, bases, sillones, cabeceras y grietas cercanas a donde duermen personas.',caracteristicas:'Pequeñas, ovaladas, café rojizo; se aplanan para esconderse y salen de noche.',alimentacion:'Sangre humana, principalmente mientras la persona duerme.',riesgo:'Picaduras, comezón e insomnio; no se considera que transmitan enfermedades de forma importante, pero la infestación se extiende fácil.',reproduccion:'La hembra pone huevos en grietas; las crías necesitan alimentarse para mudar y llegar a adultas.'},
Alacranes:{familia:'Arácnidos · Buthidae',grupo:'aracnidos',cientifico:'Centruroides spp.',habitat:'Piedras, escombro, leña, jardines, muros, registros y entradas de casa.',caracteristicas:'Ocho patas, pinzas y cola segmentada con aguijón; actividad nocturna.',alimentacion:'Insectos y otros artrópodos pequeños.',riesgo:'Su picadura puede ser peligrosa, sobre todo en niños, adultos mayores y personas sensibles; ante síntomas busca atención médica.',reproduccion:'Las crías nacen vivas y viajan sobre la espalda de la madre hasta su primera muda.'},
Hormigas:{familia:'Rastreros · Formicidae',grupo:'rastreros',cientifico:'Diversas especies, p. ej. Solenopsis y Camponotus',habitat:'Jardín, banquetas, muros, cocina y huecos con humedad.',caracteristicas:'Viven en colonias con reina, obreras y rutas de olor muy marcadas.',alimentacion:'Azúcares, grasas, semillas, insectos y restos de comida según la especie.',riesgo:'Contaminan alimentos; algunas pican o muerden y otras dañan madera o cables.',reproduccion:'La reina pone huevos continuamente; una colonia puede tener miles de obreras.'},
'Arañas':{familia:'Arácnidos · Araneae',grupo:'aracnidos',cientifico:'Diversas especies domésticas y de jardín',habitat:'Esquinas, techos, bodegas, jardines y lugares poco movidos.',caracteristicas:'Ocho patas y dos partes corporales; muchas tejen telarañas para cazar.',alimentacion:'Insectos y otros artrópodos; ayudan a controlar otras plagas.',riesgo:'La mayoría no representa riesgo importante; algunas especies pueden causar reacciones si muerden al ser presionadas.',reproduccion:'Ponen huevos en sacos de seda; las crías se dispersan por aire o caminando.'},
Mosquitos:{familia:'Voladores · Culicidae',grupo:'voladores picadores',cientifico:'Aedes aegypti y Culex spp.',habitat:'Agua estancada en cubetas, macetas, llantas, canaletas y registros.',caracteristicas:'Delgados, con patas largas; pican más al amanecer y atardecer según especie.',alimentacion:'Las hembras buscan sangre para producir huevos; machos y hembras también toman néctar.',riesgo:'Aedes puede transmitir dengue, zika y chikungunya; por eso importa eliminar criaderos.',reproduccion:'Huevos en agua; larvas y pupas acuáticas y adulto volador en pocos días con calor.'},
Moscas:{familia:'Voladores · Muscidae',grupo:'voladores',cientifico:'Musca domestica',habitat:'Basura, alimentos, drenajes, excremento y materia orgánica en descomposición.',caracteristicas:'Ojos grandes, cuerpo grisáceo y vuelo rápido; se posan sobre comida y desechos.',alimentacion:'Líquidos y materia orgánica; regurgitan sobre el alimento para digerirlo.',riesgo:'Pueden transportar microorganismos a alimentos y superficies.',reproduccion:'Huevos en materia orgánica húmeda; larvas/gusanos y adultos en ciclo corto con calor.'},
Termitas:{familia:'Rastreros · Isoptera',grupo:'rastreros',cientifico:'Diversas especies subterráneas y de madera seca',habitat:'Madera, marcos, muebles, papel, suelo húmedo y estructuras ocultas.',caracteristicas:'Cuerpo blando y claro; obreras ocultas, soldados con cabeza fuerte y reproductores alados en enjambres.',alimentacion:'Celulosa de madera, papel y cartón.',riesgo:'No pican personas, pero dañan muebles y estructuras; requieren valoración antes de definir el servicio.',reproduccion:'Colonias con reina que pone huevos por años; pueden crecer ocultas mucho tiempo.'},
Roedores:{familia:'Roedores · Muridae',grupo:'roedores',cientifico:'Rattus norvegicus / Mus musculus',habitat:'Techos, bodegas, patios, registros, drenajes y huecos con alimento.',caracteristicas:'Dientes incisivos de crecimiento continuo; roen para desgastarlos y exploran de noche.',alimentacion:'Granos, comida almacenada, basura, alimento de mascotas y casi cualquier resto.',riesgo:'Contaminan con orina/excremento, dañan cables y pueden transmitir enfermedades.',reproduccion:'Gestación corta y camadas frecuentes; sin control la población crece muy rápido.'},
Pulgas:{familia:'Picadores · Pulicidae',grupo:'picadores',cientifico:'Ctenocephalides felis',habitat:'Mascotas, alfombras, camas, sillones, patios y lugares donde duermen animales.',caracteristicas:'Muy pequeñas, sin alas, saltan lejos y se mueven entre pelo y fibras.',alimentacion:'Sangre de mascotas y, en infestaciones, también de personas.',riesgo:'Picaduras, alergias en mascotas y posible transmisión de algunos patógenos.',reproduccion:'Huevos caen al ambiente; larvas y pupas se esconden en alfombras y grietas antes de salir adultas.'}
};
const cards=[...document.querySelectorAll('.pest-card')];
function updateSelection(){
 document.querySelector('#sel-count').textContent=selected.size;
 document.querySelector('#sel-list').textContent=selected.size?`(${[...selected].join(', ')})`:'';
 const q=selected.size?`?plagas=${encodeURIComponent([...selected].map(n=>KEY[n]||n).join(','))}`:'';
 document.querySelector('#cotizar-seleccion').href=`index.html${q}#simulador`;
 const infoMsg=selected.size?`Hola, quiero información sobre estas plagas: ${[...selected].join(', ')}.`:'Hola, quiero información sobre una plaga.';
 document.querySelector('#info-seleccion').href=`https://wa.me/525530813204?text=${encodeURIComponent(infoMsg)}`;
}
function applyFilter(kind,value){
 cards.forEach(c=>{
  const info=INFO[c.dataset.name]||{};
  c.hidden = kind==='area' ? (value!=='todas'&&!c.dataset.categories.includes(value)) : !info.grupo?.includes(value);
 });
}
document.querySelectorAll('[data-filter]').forEach(btn=>btn.addEventListener('click',()=>{
 document.querySelectorAll('[data-filter],[data-family]').forEach(b=>{b.setAttribute('aria-pressed','false');b.className='btn btn-outline';});
 btn.setAttribute('aria-pressed','true');btn.className='btn btn-green';applyFilter('area',btn.dataset.filter);
}));
document.querySelectorAll('[data-family]').forEach(btn=>btn.addEventListener('click',()=>{
 document.querySelectorAll('[data-filter],[data-family]').forEach(b=>{b.setAttribute('aria-pressed','false');b.className='btn btn-outline';});
 btn.setAttribute('aria-pressed','true');btn.className='btn btn-green';applyFilter('family',btn.dataset.family);
}));
cards.forEach(card=>{
 const name=card.dataset.name, info=INFO[name]||{};
 card.tabIndex=0; card.setAttribute('role','button'); card.setAttribute('aria-expanded','false');
 card.setAttribute('aria-label',`Ver información de ${name}`);
 const family=document.createElement('span'); family.className='pest-family'; family.textContent=info.familia||'';
 card.querySelector('h3')?.after(family);
 const actions=card.querySelector('.hero-actions'); if(actions) actions.remove();
 const detail=document.createElement('div'); detail.className='pest-info'; detail.hidden=true;
 detail.innerHTML=`<dl>
  <div><dt>Nombre científico</dt><dd><em>${info.cientifico||''}</em></dd></div>
  <div><dt>Hábitat preferido</dt><dd>${info.habitat||card.dataset.refugio}</dd></div>
  <div><dt>Características</dt><dd>${info.caracteristicas||''}</dd></div>
  <div><dt>Alimentación</dt><dd>${info.alimentacion||''}</dd></div>
  <div><dt>Riesgo para las personas</dt><dd>${info.riesgo||''}</dd></div>
  <div><dt>Reproducción</dt><dd>${info.reproduccion||''}</dd></div>
  <div><dt>Señales</dt><dd>${card.dataset.senales}</dd></div>
  <div><dt>Temporada</dt><dd>${card.dataset.temporada}</dd></div></dl>`;
 const add=document.createElement('button'); add.type='button'; add.className='pest-add'; add.textContent='+';
 add.setAttribute('aria-pressed','false'); add.setAttribute('aria-label',`Agregar ${name} al simulador`);
 const label=document.createElement('p'); label.className='pest-add-label'; label.textContent='Agregar al simulador';
 card.append(detail,add,label);
 const toggleInfo=()=>{detail.hidden=!detail.hidden;card.setAttribute('aria-expanded',String(!detail.hidden));};
 card.addEventListener('click',e=>{if(e.target.closest('.pest-add'))return;toggleInfo();});
 card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toggleInfo();}});
 add.addEventListener('click',e=>{
  e.stopPropagation();
  selected.has(name)?selected.delete(name):selected.add(name);
  add.setAttribute('aria-pressed',String(selected.has(name)));
  add.textContent=selected.has(name)?'✓':'+';
  add.setAttribute('aria-label',selected.has(name)?`Quitar ${name} de la lista`:`Agregar ${name} al simulador`);
  label.textContent=selected.has(name)?'Agregada al simulador':'Agregar al simulador';
  card.classList.toggle('selected',selected.has(name));updateSelection();
 });
});
updateSelection();
