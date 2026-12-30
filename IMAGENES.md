# Imágenes necesarias para COPLA

Formato recomendado: **WebP** para fotos web, **PNG** solo para logo con transparencia y **SVG** para iconos. Evitar GIF pesados.
Peso objetivo: portada menor a 250 KB; tarjetas menor a 120 KB; logo menor a 80 KB.

## Prioritarias

| Archivo | Descripción | Tamaño aprox. | Formato |
|---|---|---:|---|
| `imagenes/portada-tecnico.webp` | Técnico COPLA aplicando en interior luminoso, sin rostro reconocible si no hay autorización | 1600×1000 | WebP |
| `imagenes/producto-verde.webp` | Atomizador verde COPLA 1 L sobre fondo limpio, etiqueta legible | 900×1100 | WebP/PNG |
| `imagenes/producto-azul.webp` | Atomizador azul COPLA 1 L sobre fondo limpio, etiqueta legible | 900×1100 | WebP/PNG |
| `imagenes/logo-copla.png` | Logo COPLA con fondo transparente | 800×800 | PNG |
| `imagenes/favicon.png` | Símbolo COPLA cuadrado | 512×512 | PNG |
| `imagenes/compartir-redes.jpg` | Portada social con logo, técnico y texto COPLA | 1200×630 | JPG/WebP |

## Plagas (una por tarjeta)

`cucarachas.webp`, `chinches.webp`, `alacranes.webp`, `hormigas.webp`, `aranas.webp`, `mosquitos.webp`, `moscas.webp`, `termitas.webp`, `roedores.webp`, `pulgas.webp`.

- Tamaño: 800×600 px, horizontal.
- Formato: WebP, menor a 120 KB cada una.
- Estilo: foto clara, primer plano identificable, sin marcas de agua, sin texto incrustado.
- Guardar fuente/licencia de cada imagen descargada; no usar imágenes de Google sin permiso.

## Servicios/confianza

| Archivo | Descripción | Tamaño aprox. |
|---|---|---:|
| `imagenes/servicio-hogar.webp` | Aplicación en zócalos/cocina | 1200×800 |
| `imagenes/servicio-negocio.webp` | Revisión en negocio/restaurante | 1200×800 |
| `imagenes/servicio-jardin.webp` | Aplicación perimetral/jardín | 1200×800 |
| `imagenes/equipo-proteccion.webp` | Técnico con EPP y equipo | 1200×800 |

Romo puede buscar/seleccionar/descargar candidatas con licencia adecuada, generar ilustraciones de apoyo y optimizarlas. Las fotos reales de Luis/Gonzalo y productos tendrán prioridad para confianza.

## Estado 2026-12-29

- `imagenes/portada-tecnico.webp`: imagen de apoyo generada por Romo, 1600×1000, optimizada. No representa a Luis, Gonzalo ni a un cliente real; reemplazarla o complementarla con fotos reales.
- Plagas: fotografías temporales de Wikimedia Commons enlazadas desde `plagas.html`, con autores y enlaces a la ficha/licencia en “Créditos de imágenes” al final de esa página.
- Luis agregará después sus fotos reales; entonces se decidirá dónde ubicarlas o si conviene una pequeña galería.


## Estado 2026-12-30: serie de Servicios aprobada

Luis aprobó la segunda versión de las imágenes de Servicios y se integró en `servicios.html`:

- `imagenes/servicio-hogar.webp`: aplicación interior de pie con aspersor manual de acero inoxidable, en “Hogares y Airbnb”.
- `imagenes/servicio-negocio.webp`: inspección de pie con linterna, tableta y trampa de monitoreo, en “Negocios y oficinas”.
- `imagenes/servicio-jardin.webp`: aplicación perimetral caminando con aspersora motorizada de mochila, en “Restaurantes, almacenes y áreas verdes”.
- `imagenes/equipo-proteccion.webp`: ajuste de mascarilla y gafas antes del servicio, en “Opciones con cuidado”.

Las cuatro miden 1200×800 px, están optimizadas en WebP por debajo de 160 KB y muestran el uniforme de referencia —playera polo gris claro de manga larga, pantalón cargo oscuro, guantes y botas negras, mascarilla y gafas— con el logotipo COPLA en el pecho izquierdo. Luis pidió poses y técnicas naturales y distintas por área; no repetir al técnico arrodillado en todas las imágenes. Son imágenes de apoyo generadas y no identifican a un cliente real. Los archivos binarios se entregan a Luis en ZIP para guardarlos en su carpeta local `imagenes/`, porque la ruta de GitHub usada no sube binarios.


## Imagen para compartir aprobada

Luis compartió la versión corregida de la imagen social con el logotipo blanco de contorno negro, “En todo Morelos”, “Cotiza ahora mismo” y los números de Cuernavaca y Cuautla. Se recortó de 1344×756 a 1200×630 px y se optimizó a aproximadamente 154 KB como `imagenes/compartir-redes.jpg`. Quedó integrada como `og:image` y `twitter:image` en Inicio, Servicios, Plagas, Contacto y Privacidad. Cuando se confirme el dominio principal, cambiar esas rutas relativas por URL absolutas y agregar `og:url`/canonical.


## Fondo del panel aprobado e integrado

Luis aprobó usar su imagen crema con alacrán y cucaracha en mira como fondo del panel. Se integró en dos variantes: `imagenes/panel-fondo.webp` para computadora (1344×756 px) y `imagenes/panel-fondo-movil.webp` para teléfono (900×1600 px), con velo crema para legibilidad, tarjetas casi sólidas, menú lateral oscuro en computadora y menú superior deslizable en teléfono. La integración es solo de presentación/navegación por anclas; se conservaron los IDs existentes y no se modificó `js/panel.js`, Firebase ni reglas.


## Portada de Inicio

Luis decidió retirar de Inicio la imagen generada del técnico (`portada-tecnico.webp`). Se eliminó el bloque `figure.hero-media` y la clase de dos columnas; el texto y botones quedaron centrados con `hero-sin-imagen`. El archivo de imagen se conserva en la carpeta/respaldo por si se necesita después.


## Menú con logo metálico y ciempiés

Luis aprobó integrar su diseño `barra.png`. El logo metálico plateado con mira naranja se extrajo directamente de esa imagen como `logo-menu-copla-metalico.webp` (867×336, fondo transparente) y ya no funciona como enlace a Inicio. El ciempiés se adaptó como fondo largo `fondo-menu-ciempies.webp` (1920×160) y versión móvil `fondo-menu-ciempies-movil.webp` (1200×180). Los textos Inicio, Servicios, Plagas y Contacto permanecen como enlaces reales en HTML, no dentro de la imagen.


## Banner de Inicio retirado

Luis decidió quitar el banner COPLA de Inicio. Se eliminaron la sección `home-banner` y sus estilos; los archivos `banner-inicio-copla.webp` y `banner-inicio-copla-960.webp` se conservan en carpeta/respaldo por si se necesitan después.

Luis pidió mover el logo del menú a la izquierda para que no se encime con el ciempiés. La barra usa un contenedor más ancho (96%, máximo 1280 px), el logo queda pegado al borde izquierdo y el ciempiés de ambos fondos se desplazó a la derecha.


## Fondo de Inicio — 2026-12-30

- Original aportado por Luis: `fondo-negro.jpeg`.
- `imagenes/fondo-inicio-negro.webp`: 1600×900, fondo de computadora para la sección 2 de Inicio.
- `imagenes/fondo-inicio-negro-movil.webp`: 900×1300, recorte vertical para teléfono con el motivo arriba y zona oscura para el texto.
- Ambos se usan con velo oscuro en CSS para mantener legible el título, eslogan, resumen, tipos de servicio y botones.

- Ajuste de color elegido por Luis: opción A, verde petróleo COPLA (#0F3D2E a #1B5E43), con velo reducido y acentos terracota claro #E08A5F; sustituye la versión negra anterior conservando los mismos nombres de archivo.
