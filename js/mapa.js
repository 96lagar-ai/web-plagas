// Google Maps del cotizador: buscador, pin movible y ubicación actual.
// REGLA: la ubicación solo se adjunta al enviar la cotización por WhatsApp. Ver REGLAS.md, sección 3.
(function(){
 const estado=document.getElementById('ubicacion-estado');
 const direccion=document.getElementById('direccion');
 const boton=document.getElementById('usar-ubicacion');
 const contenedor=document.getElementById('mapa-google');
 const vista=document.getElementById('mapa-vista');
 let map,marker,geocoder;
 function setLocation(lat,lng,address){
  const pos={lat,lng};
  if(marker){marker.setPosition(pos);map.panTo(pos);map.setZoom(16);}
  if(address)direccion.value=address;
  window.setQuoteLocation?.(pos);
  estado.textContent='Ubicación marcada. Puedes mover el pin para ajustarla.';
 }
 function reverse(lat,lng){
  geocoder.geocode({location:{lat,lng}},(results,status)=>{
   setLocation(lat,lng,status==='OK'&&results[0]?results[0].formatted_address:'');
  });
 }
 window.initCoplaMap=function(){
  const centro={lat:18.88,lng:-99.05}; // Entre Cuernavaca y Cuautla.
  map=new google.maps.Map(contenedor,{center:centro,zoom:10,mapTypeControl:false,streetViewControl:false,fullscreenControl:false});
  marker=new google.maps.Marker({map,position:centro,draggable:true,title:'Ubicación del servicio'});
  geocoder=new google.maps.Geocoder();
  contenedor.hidden=false;vista.hidden=true;
  estado.textContent='Busca tu dirección, usa tu ubicación actual o mueve el pin.';
  const autocomplete=new google.maps.places.Autocomplete(direccion,{
   componentRestrictions:{country:'mx'},
   fields:['formatted_address','geometry','name'],
   types:['geocode','establishment']
  });
  autocomplete.bindTo('bounds',map);
  autocomplete.addListener('place_changed',()=>{
   const place=autocomplete.getPlace();
   if(!place.geometry?.location){estado.textContent='No encontramos ese punto. Mueve el pin manualmente.';return;}
   setLocation(place.geometry.location.lat(),place.geometry.location.lng(),place.formatted_address||place.name||direccion.value);
  });
  marker.addListener('dragend',()=>{const p=marker.getPosition();reverse(p.lat(),p.lng());});
  map.addListener('click',e=>reverse(e.latLng.lat(),e.latLng.lng()));
  boton.addEventListener('click',()=>{
   if(!navigator.geolocation){estado.textContent='Tu navegador no permite obtener la ubicación. Mueve el pin manualmente.';return;}
   estado.textContent='Buscando tu ubicación…';
   navigator.geolocation.getCurrentPosition(
    p=>reverse(p.coords.latitude,p.coords.longitude),
    ()=>{estado.textContent='No pudimos obtener tu ubicación. Busca tu dirección o mueve el pin.';},
    {enableHighAccuracy:true,timeout:10000}
   );
  });
 };
 const key=window.COPLA_MAPS_API_KEY;
 if(!key){estado.textContent='Mapa en preparación. Por ahora usa tu ubicación actual para ver el punto.';return;}
 const script=document.createElement('script');
 script.src=`https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(key)}&libraries=places&language=es&region=MX&callback=initCoplaMap`;
 script.async=true;script.defer=true;
 script.onerror=()=>{estado.textContent='No se pudo cargar Google Maps. Revisa la clave y sus restricciones.';};
 document.head.appendChild(script);
})();
