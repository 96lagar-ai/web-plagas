// Google Maps del cotizador: buscador, pin movible y ubicación actual.
// REGLA: la ubicación solo se adjunta al enviar la cotización por WhatsApp. Ver REGLAS.md, sección 3.
// Se usan Places UI Kit y Geocoding API v4 para que también funcione con la clave demo de pruebas.
(function () {
  const estado = document.getElementById('ubicacion-estado');
  const direccion = document.getElementById('direccion');
  const boton = document.getElementById('usar-ubicacion');
  const contenedor = document.getElementById('mapa-google');
  const vista = document.getElementById('mapa-vista');
  const key = window.COPLA_MAPS_API_KEY;
  let map;
  let marker;
  let buscadorGoogle;

  function setLocation(lat, lng, address) {
    const pos = { lat, lng };
    if (marker) {
      marker.setPosition(pos);
      map.panTo(pos);
      map.setZoom(16);
    }
    if (address) {
      direccion.value = address;
      if (buscadorGoogle) buscadorGoogle.value = address;
    }
    window.setQuoteLocation?.(pos);
    estado.textContent = 'Ubicación marcada. Puedes mover el pin para ajustarla.';
  }

  async function reverse(lat, lng) {
    // Primero se marca el punto; la dirección escrita se completa si Google la devuelve.
    setLocation(lat, lng, '');
    try {
      const url = `https://geocode.googleapis.com/v4/geocode/location/${lat},${lng}?languageCode=es&regionCode=MX`;
      const response = await fetch(url, {
        headers: {
          'X-Goog-Api-Key': key,
          'X-Goog-FieldMask': 'results.formattedAddress'
        }
      });
      if (!response.ok) throw new Error('Geocoding no disponible');
      const data = await response.json();
      const address = data.results?.[0]?.formattedAddress;
      if (address) setLocation(lat, lng, address);
    } catch (error) {
      estado.textContent = 'Ubicación marcada. Escribe una referencia si el campo de dirección quedó vacío.';
    }
  }

  window.initCoplaMap = async function () {
    const centro = { lat: 18.88, lng: -99.05 }; // Entre Cuernavaca y Cuautla.
    map = new google.maps.Map(contenedor, {
      center: centro,
      zoom: 10,
      mapTypeControl: false,
      streetViewControl: false,
      fullscreenControl: false
    });
    marker = new google.maps.Marker({
      map,
      position: centro,
      draggable: true,
      title: 'Ubicación del servicio'
    });
    contenedor.hidden = false;
    vista.hidden = true;
    estado.textContent = 'Busca tu dirección, usa tu ubicación actual o mueve el pin.';

    try {
      // BasicPlaceAutocompleteElement es el buscador de Places UI Kit compatible con la clave demo.
      const { BasicPlaceAutocompleteElement } = await google.maps.importLibrary('places');
      buscadorGoogle = new BasicPlaceAutocompleteElement({
        includedRegionCodes: ['mx'],
        locationBias: { radius: 70000, center: centro },
        placeholder: direccion.placeholder,
        requestedLanguage: 'es',
        requestedRegion: 'mx'
      });
      buscadorGoogle.id = 'direccion-google';
      buscadorGoogle.setAttribute('aria-label', 'Dirección, colonia o referencia');
      direccion.insertAdjacentElement('afterend', buscadorGoogle);
      direccion.hidden = true;
      direccion.required = false;

      // Si la persona escribe sin elegir sugerencia, se conserva su texto como referencia.
      buscadorGoogle.addEventListener('input', () => {
        direccion.value = buscadorGoogle.value || '';
      });
      buscadorGoogle.addEventListener('gmp-select', async (event) => {
        const textoEscrito = direccion.value;
        try {
          const placeId = event.place?.id;
          if (!placeId) throw new Error('Sin Place ID');
          estado.textContent = 'Ubicando la dirección elegida…';
          const url = `https://geocode.googleapis.com/v4/geocode/places/${encodeURIComponent(placeId)}?languageCode=es&regionCode=MX`;
          const response = await fetch(url, {
            headers: {
              'X-Goog-Api-Key': key,
              'X-Goog-FieldMask': 'formattedAddress,location'
            }
          });
          if (!response.ok) throw new Error('Geocoding no disponible');
          const data = await response.json();
          const lat = data.location?.latitude;
          const lng = data.location?.longitude;
          if (typeof lat !== 'number' || typeof lng !== 'number') throw new Error('Sin ubicación');
          setLocation(lat, lng, data.formattedAddress || textoEscrito);
        } catch (error) {
          estado.textContent = 'No encontramos ese punto. Mueve el pin manualmente.';
        }
      });
      buscadorGoogle.addEventListener('gmp-error', () => {
        estado.textContent = 'El buscador de Google no respondió. Mueve el pin o usa tu ubicación actual.';
      });
    } catch (error) {
      estado.textContent = 'El mapa cargó, pero no el buscador. Mueve el pin o usa tu ubicación actual.';
    }

    marker.addListener('dragend', () => {
      const p = marker.getPosition();
      reverse(p.lat(), p.lng());
    });
    map.addListener('click', (e) => reverse(e.latLng.lat(), e.latLng.lng()));
    boton.addEventListener('click', () => {
      if (!navigator.geolocation) {
        estado.textContent = 'Tu navegador no permite obtener la ubicación. Mueve el pin manualmente.';
        return;
      }
      estado.textContent = 'Buscando tu ubicación…';
      navigator.geolocation.getCurrentPosition(
        (p) => reverse(p.coords.latitude, p.coords.longitude),
        () => { estado.textContent = 'No pudimos obtener tu ubicación. Busca tu dirección o mueve el pin.'; },
        { enableHighAccuracy: true, timeout: 10000 }
      );
    });
  };

  if (!key) {
    estado.textContent = 'Mapa en preparación. Por ahora usa tu ubicación actual para ver el punto.';
    return;
  }
  const script = document.createElement('script');
  script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(key)}&libraries=places&language=es&region=MX&callback=initCoplaMap`;
  script.async = true;
  script.defer = true;
  script.onerror = () => {
    estado.textContent = 'No se pudo cargar Google Maps. Revisa la clave y sus restricciones.';
  };
  document.head.appendChild(script);
})();
