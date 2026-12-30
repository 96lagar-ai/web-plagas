/* COPLA - Cotizador prototipo
   REGLAS: ver REGLAS.md, secciones 2, 3 y 4.
   La ubicación solo se adjunta al mensaje cuando el cliente envía por WhatsApp. */
(() => {
  'use strict';
  const form = document.getElementById('cotizador-form');
  if (!form) return;

  const resultado = document.getElementById('cotizacion-resultado');
  const textoResultado = document.getElementById('cotizacion-texto');
  const enlaceWhatsApp = document.getElementById('enviar-whatsapp');
  const estadoUbicacion = document.getElementById('ubicacion-estado');
  const botonUbicacion = document.getElementById('usar-ubicacion');
  const mapaVista = document.getElementById('mapa-vista');
  const plagaSelect = document.getElementById('plaga-select');
  const plagasSeleccionadas = document.getElementById('plagas-seleccionadas');
  const plagasOcultas = document.getElementById('plagas-ocultas');
  const otraPlagaWrap = document.getElementById('otra-plaga-wrap');
  const camposInmueble = document.getElementById('campos-inmueble');

  // TODO-LUIS: confirmar coordenadas exactas de Hacienda San Carlos Borromeo.
  const AREAS = [
    { nombre: 'Cuernavaca', telefono: '527773638388', lat: 18.92179, lng: -99.20536 },
    { nombre: 'Cuautla', telefono: '525530813204', lat: 18.8123, lng: -98.9541 }
  ];
  const NOMBRES_PLAGAS = {
    cucarachas: 'Cucarachas', chinches: 'Chinches', alacranes: 'Alacranes',
    hormigas: 'Hormigas', aranas: 'Arañas', mosquitos: 'Mosquitos',
    moscas: 'Moscas', termitas: 'Termitas', roedores: 'Roedores',
    pulgas: 'Pulgas', otra: 'Otra'
  };

  // Campos según inmueble. Solo los necesarios para cotizar o revisar manualmente.
  const CAMPOS = {
    casa: [
      ['cuartos', 'Cuartos', 'number', 2, true, 'Cuenta cocina, comedor y estudio como cuartos.'],
      ['banos', 'Baños', 'number', 1, true],
      ['jardin', 'Jardín', 'jardin', 'sin', true],
      ['metros', 'Metros cuadrados (opcional)', 'number', '', false]
    ],
    departamento: [
      ['cuartos', 'Cuartos', 'number', 2, true, 'Cuenta cocina, comedor y estudio como cuartos.'],
      ['banos', 'Baños', 'number', 1, true],
      ['piso', 'Piso donde se encuentra', 'number', 1, true],
      ['jardin', 'Terraza o balcón', 'jardin', 'sin', true],
      ['metros', 'Metros cuadrados (opcional)', 'number', '', false]
    ],
    airbnb: [
      ['cuartos', 'Recámaras y espacios comunes', 'number', 2, true, 'Cuenta sala, comedor y cocina como espacios.'],
      ['camas', 'Número de camas', 'number', '', true],
      ['banos', 'Baños', 'number', 1, true],
      ['jardin', 'Jardín o terraza', 'jardin', 'sin', true],
      ['metros', 'Metros cuadrados (opcional)', 'number', '', false],
      ['alberca', '¿Tiene alberca?', 'si-no', 'no', true]
    ],
    negocio: [
      ['giro', 'Giro del negocio', 'text', '', true, 'Ej. tienda, estética, taller, farmacia.'],
      ['cuartos', 'Áreas o espacios a tratar', 'number', 2, true],
      ['metros', 'Metros cuadrados aproximados', 'number', '', true],
      ['banos', 'Baños', 'number', 1, true],
      ['cocina', '¿Prepara o almacena alimentos?', 'si-no', 'no', true],
      ['jardin', 'Exterior o jardín', 'jardin', 'sin', true]
    ],
    oficina: [
      ['cuartos', 'Oficinas o espacios a tratar', 'number', 2, true],
      ['personas', 'Personas que trabajan ahí', 'number', '', true],
      ['metros', 'Metros cuadrados aproximados', 'number', '', true],
      ['banos', 'Baños', 'number', 1, true],
      ['jardin', 'Exterior o jardín', 'jardin', 'sin', true],
      ['cocina', '¿Tiene cocina o comedor?', 'si-no', 'no', true]
    ],
    restaurante: [
      ['giro', 'Tipo de restaurante o cocina', 'text', '', true],
      ['capacidad', 'Capacidad aproximada de comensales', 'number', '', true],
      ['metros', 'Metros cuadrados totales', 'number', '', true],
      ['cocinaMetros', 'Metros cuadrados de cocina', 'number', '', true],
      ['almacenSeco', '¿Tiene almacén seco?', 'si-no', 'si', true],
      ['barra', '¿Tiene barra o área de bebidas?', 'si-no', 'no', true],
      ['banos', 'Baños', 'number', 1, true],
      ['jardin', 'Terraza o jardín', 'jardin', 'sin', true]
    ],
    almacen: [
      ['metros', 'Metros cuadrados totales', 'number', '', true],
      ['altura', 'Altura aproximada en metros', 'number', '', true],
      ['mercancia', 'Tipo de mercancía', 'text', '', true],
      ['andenes', 'Número de andenes o accesos', 'number', 1, true],
      ['banos', 'Baños', 'number', 1, true],
      ['oficinas', '¿Incluye oficinas?', 'si-no', 'no', true],
      ['jardin', 'Exterior o patio de maniobras', 'jardin', 'sin', true]
    ],
    'area-verde': [
      ['metros', 'Metros cuadrados de jardín', 'number', '', true],
      ['arboles', 'Número aproximado de árboles', 'number', 0, true],
      ['vegetacion', 'Tipo principal de vegetación', 'text', '', true, 'Ej. pasto, plantas ornamentales, frutales.'],
      ['alberca', '¿Tiene alberca?', 'si-no', 'no', true]
    ],
    otro: [
      ['otroInmueble', '¿Qué tipo de inmueble es?', 'text', '', true, 'Ej. escuela, hotel, salón, industria, clínica.'],
      ['uso', 'Uso principal', 'text', '', true, 'Ej. clases, hospedaje, eventos, producción.'],
      ['metros', 'Metros cuadrados aproximados', 'number', '', true],
      ['niveles', 'Número de niveles', 'number', 1, true],
      ['cuartos', 'Espacios o áreas a tratar', 'number', '', true],
      ['banos', 'Baños', 'number', 1, true],
      ['jardin', 'Exterior o jardín', 'jardin', 'sin', true],
      ['descripcion', 'Describe brevemente el lugar', 'text', '', false, 'Ej. salones, cocina, bodega, patio y oficinas.']
    ]
  };

  let ubicacion = null;
  let resultadoVigente = false;
  const plagas = new Set();
  // Plagas puede preseleccionar desde su catálogo con claves estables.
  new URLSearchParams(location.search).get('plagas')?.split(',').forEach((valor) => {
    const clave = valor.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    if (NOMBRES_PLAGAS[clave]) plagas.add(clave);
  });
  const dinero = (v) => v.toLocaleString('es-MX');
  const redondearArriba10 = (v) => Math.ceil(v / 10) * 10;

  function distanciaKm(a, b) {
    const rad = (g) => g * Math.PI / 180;
    const dLat = rad(b.lat - a.lat), dLng = rad(b.lng - a.lng);
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
    return 6371 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
  }
  function areaMasCercana() {
    if (!ubicacion) return null;
    return AREAS.map(a => ({ ...a, distancia: distanciaKm(ubicacion, a) })).sort((a, b) => a.distancia - b.distancia)[0];
  }

  function invalidarResultado() {
    if (!resultadoVigente) return;
    resultadoVigente = false;
    textoResultado.textContent = 'Cambiaste datos de la cotización. Pulsa Cotizar otra vez para actualizar el precio y el mensaje.';
    enlaceWhatsApp.hidden = true;
    enlaceWhatsApp.removeAttribute('href');
    resultado.hidden = false;
  }
  form.addEventListener('input', invalidarResultado);
  form.addEventListener('change', invalidarResultado);

  function pintarPlagas() {
    plagasSeleccionadas.replaceChildren();
    plagasOcultas.replaceChildren();
    plagas.forEach((valor) => {
      const tag = document.createElement('span');
      tag.className = 'tag';
      tag.append(document.createTextNode(NOMBRES_PLAGAS[valor]));
      const quitar = document.createElement('button');
      quitar.type = 'button';
      quitar.textContent = '×';
      quitar.setAttribute('aria-label', `Quitar ${NOMBRES_PLAGAS[valor]}`);
      quitar.addEventListener('click', () => { plagas.delete(valor); pintarPlagas(); invalidarResultado(); });
      tag.append(quitar);
      plagasSeleccionadas.append(tag);

      const oculto = document.createElement('input');
      oculto.type = 'hidden'; oculto.name = 'plagas'; oculto.value = valor;
      plagasOcultas.append(oculto);
    });
    otraPlagaWrap.hidden = !plagas.has('otra');
    if (!plagas.size) plagasSeleccionadas.textContent = 'Aún no agregas plagas.';
  }
  // Al tocar/seleccionar una plaga se agrega de inmediato como etiqueta con ×.
  plagaSelect.addEventListener('change', () => {
    if (!plagaSelect.value) return;
    plagas.add(plagaSelect.value);
    plagaSelect.value = '';
    pintarPlagas();
  });
  pintarPlagas();

  function crearCampo([nombre, etiqueta, tipo, valor, requerido, ayuda]) {
    const wrap = document.createElement('div');
    wrap.className = 'field';
    const label = document.createElement('label');
    label.htmlFor = `campo-${nombre}`;
    label.textContent = etiqueta;
    wrap.append(label);

    let control;
    if (tipo === 'jardin' || tipo === 'si-no') {
      control = document.createElement('select');
      const opciones = tipo === 'jardin'
        ? [['sin', 'Sin jardín'], ['pequeno', 'Pequeño, hasta 30 m²'], ['mediano', 'Mediano, 31 a 80 m²'], ['grande', 'Grande, más de 80 m²']]
        : [['no', 'No'], ['si', 'Sí']];
      opciones.forEach(([v, t]) => control.add(new Option(t, v)));
    } else {
      control = document.createElement('input');
      control.type = tipo;
      if (tipo === 'number') {
        const enteros = ['cuartos','banos','camas','personas','capacidad','andenes','arboles','niveles','piso'];
        control.min = ['cuartos','banos','niveles','piso'].includes(nombre) ? '1' : '0';
        control.max = nombre === 'metros' || nombre === 'cocinaMetros' ? '100000' : '999';
        control.step = enteros.includes(nombre) ? '1' : 'any';
        control.inputMode = enteros.includes(nombre) ? 'numeric' : 'decimal';
      }
    }
    control.id = `campo-${nombre}`;
    control.name = nombre;
    control.value = valor;
    control.required = requerido;
    wrap.append(control);
    if (ayuda) {
      const p = document.createElement('p');
      p.className = 'help'; p.textContent = ayuda;
      wrap.append(p);
    }
    return wrap;
  }

  function pintarCampos() {
    const previos = {};
    camposInmueble.querySelectorAll('[name]').forEach((c) => { previos[c.name] = c.value; });
    camposInmueble.replaceChildren(...CAMPOS[form.tipoInmueble.value].map(crearCampo));
    camposInmueble.querySelectorAll('[name]').forEach((c) => {
      if (previos[c.name] !== undefined && previos[c.name] !== '') c.value = previos[c.name];
    });
  }
  form.tipoInmueble.addEventListener('change', pintarCampos);
  pintarCampos();

  window.setQuoteLocation = (pos) => { ubicacion = pos; invalidarResultado(); };
  botonUbicacion.addEventListener('click', () => {
    if (window.google?.maps) return; // mapa.js maneja el botón cuando Google Maps cargó.
    if (!navigator.geolocation) {
      estadoUbicacion.textContent = 'Tu navegador no permite obtener la ubicación. Podrás marcarla en el mapa.';
      return;
    }
    estadoUbicacion.textContent = 'Buscando tu ubicación…';
    navigator.geolocation.getCurrentPosition((posicion) => {
      ubicacion = { lat: posicion.coords.latitude, lng: posicion.coords.longitude };
      estadoUbicacion.textContent = 'Ubicación marcada en el mapa. Cuando conectemos Google Maps podrás buscar otra dirección y mover el pin.';
      // Vista temporal sin API; el buscador y pin movible llegarán con Google Maps.
      mapaVista.src = `https://www.google.com/maps?q=${ubicacion.lat},${ubicacion.lng}&z=16&output=embed`;
      mapaVista.hidden = false;
    }, () => {
      estadoUbicacion.textContent = 'No pudimos obtener tu ubicación. Podrás marcarla manualmente en el mapa.';
    }, { enableHighAccuracy: true, timeout: 10000 });
  });

  form.addEventListener('submit', (evento) => {
    evento.preventDefault();
    const datos = new FormData(form);
    const nombre = String(datos.get('nombre') || '').trim();
    const direccion = String(datos.get('direccion') || '').trim();
    const tipo = String(datos.get('tipoInmueble') || '');
    const tipoTexto = form.tipoInmueble.selectedOptions[0].textContent.trim();
    const nivel = String(datos.get('nivel') || 'leve');
    const otraPlaga = String(datos.get('otraPlaga') || '').trim();
    const listaPlagas = [...plagas];

    if (!direccion || !listaPlagas.length || (listaPlagas.includes('otra') && !otraPlaga)) {
      textoResultado.textContent = !direccion ? 'Escribe una dirección o referencia para continuar.' : !listaPlagas.length ? 'Agrega al menos una plaga.' : 'Escribe cuál es la otra plaga.';
      enlaceWhatsApp.hidden = true;
      resultado.hidden = false;
      const objetivo = !direccion ? document.getElementById('direccion') : !listaPlagas.length ? plagaSelect : document.getElementById('otra-plaga');
      objetivo.focus({ preventScroll: true });
      objetivo.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    const valor = (n, defecto = 0) => Number(datos.get(n) || defecto);
    const cuartos = valor('cuartos', 2), banos = valor('banos', 1), metros = valor('metros');
    const jardin = String(datos.get('jardin') || 'sin');
    const jardinTexto = { sin: 'sin jardín', pequeno: 'jardín pequeño', mediano: 'jardín mediano', grande: 'jardín grande' }[jardin];
    const plagasTexto = listaPlagas.map(p => p === 'otra' ? (otraPlaga || 'otra plaga') : NOMBRES_PLAGAS[p].toLowerCase()).join(', ');

    const detalles = CAMPOS[tipo].map(([campo, etiqueta]) => {
      const v = String(datos.get(campo) || '').trim();
      if (!v) return '';
      const visible = campo === 'jardin' ? jardinTexto : v === 'si' ? 'sí' : v === 'no' ? 'no' : v;
      return `${etiqueta.replace(' (opcional)', '')}: ${visible}`;
    }).filter(Boolean).join('; ');

    const revisionManual = ['restaurante', 'almacen', 'area-verde', 'otro'].includes(tipo) || listaPlagas.includes('termitas');
    let estimacionTexto;
    let rangoMin = 0, rangoMax = 0;
    if (revisionManual) {
      estimacionTexto = 'Este caso requiere revisión manual para darte un precio responsable.';
    } else {
      const porCuartos = 600 + Math.max(0, cuartos - 2) * 100 + Math.max(0, banos - 1) * 70;
      const porMetros = metros > 0 ? metros * 6.66 : 0;
      let calculo = Math.max(porCuartos, porMetros);
      calculo += { sin: 0, pequeno: 150, mediano: 250, grande: 400 }[jardin];
      if (listaPlagas.includes('chinches')) calculo += 80;
      if (listaPlagas.includes('pulgas')) calculo += 80;
      if (listaPlagas.includes('roedores')) calculo += 40;
      if (nivel === 'moderado') calculo *= 1.10;
      if (nivel === 'grave') calculo *= 1.20;
      const minimo = Math.max(600, redondearArriba10(calculo - 50));
      const maximo = redondearArriba10(calculo * 1.25);
      rangoMin = minimo; rangoMax = maximo;
      estimacionTexto = `Cotización estimada: A partir de $${dinero(minimo)}–$${dinero(maximo)} MXN.`;
    }

    textoResultado.textContent = estimacionTexto;
    // Estadística agregada sin datos personales ni ubicación exacta.
    window.dispatchEvent(new CustomEvent('copla:cotizacion', { detail: {
      area: areaMasCercana()?.nombre || String(datos.get('areaManual') || 'Sin ubicación'), tipoInmueble: tipo,
      plagas: listaPlagas, nivel, revisionManual, rangoMin, rangoMax
    } }));
    resultado.hidden = false;
    const area = areaMasCercana() || AREAS.find(a => a.nombre === String(datos.get('areaManual') || ''));
    const saludo = nombre ? `Hola, soy ${nombre} y` : 'Hola,';
    const ubicacionTexto = ubicacion ? `\nUbicación: https://www.google.com/maps?q=${ubicacion.lat},${ubicacion.lng}` : '';
    const mensaje = `${saludo} me interesa cotizar ${tipoTexto.toLowerCase()}. ${detalles}. ` +
      `He visto ${plagasTexto}, y considero que el nivel de infestación es ${nivel}. ` +
      `Dirección o referencia: ${direccion}. ${estimacionTexto}${ubicacionTexto}`;

    if (area) {
      enlaceWhatsApp.href = `https://wa.me/${area.telefono}?text=${encodeURIComponent(mensaje)}`;
      enlaceWhatsApp.textContent = `Enviar cotización por WhatsApp a ${area.nombre}`;
      enlaceWhatsApp.removeAttribute('aria-disabled');
      enlaceWhatsApp.hidden = false;
    } else {
      enlaceWhatsApp.removeAttribute('href');
      enlaceWhatsApp.textContent = 'Elige Cuernavaca o Cuautla en “Área si no marcas pin” y vuelve a cotizar';
      enlaceWhatsApp.setAttribute('aria-disabled', 'true');
      enlaceWhatsApp.hidden = false;
    }
    resultadoVigente = true;
    resultado.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
})();
