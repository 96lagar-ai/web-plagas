# Reglas de la página de COPLA

Este archivo es una guía interna para Luis. Resume cómo debe funcionar la página y por qué se tomó cada decisión. No es contenido visible para el cliente.

Cuando una regla cambie, se debe actualizar este archivo y también el comentario correspondiente en el código.

## 1. Marca y datos generales

- La marca principal es **COPLA**.
- Por el momento no se usará el nombre **El Exterminador** en la página.
- El eslogan es **“Cazamos la plaga, protegemos tu hogar”**.
- Facebook seguirá temporalmente como **PlagasCuernavaca**, marcado con `TODO-LUIS`.
- Instagram seguirá temporalmente como **@luis.plagas**, marcado con `TODO-LUIS`.
- El correo definitivo está pendiente. Cualquier correo provisional debe marcarse con `TODO-LUIS` y no publicarse hasta confirmar que el dominio y buzón existen y pertenecen a COPLA.
- Se mostrarán dos teléfonos visibles sin etiquetarlos por ciudad.
- Mensaje público de cobertura: **todo el estado de Morelos**. No se presentará el servicio como limitado a Cuernavaca y Cuautla, para no desanimar a clientes de otros municipios.
- Internamente, Luis y Gonzalo se reparten las solicitudes según ubicación, agenda y disponibilidad.
- Ambos números tienen WhatsApp activo.
- El botón fijo de WhatsApp usa por defecto el número principal 777 363 8388.
- Horario principal: lunes a viernes de 8:00 a 18:00 h y sábado de 9:00 a 16:00 h.
- Se aceptan servicios fuera del horario principal agendando con anticipación.
- Las dudas y cotizaciones pueden solicitarse a cualquier hora.
- La meta interna de contacto es aproximadamente una hora, pero no se promete al cliente.
- El cliente verá que se le contactará enseguida o lo más pronto posible, dentro y fuera del horario principal.
- Métodos de pago: efectivo y transferencia.
- Se ofrece factura para cualquier servicio.
- La página no dirá “precios más IVA”. Al solicitar factura se revisará cada caso, porque algunos precios ya contemplan IVA y en otros puede ser necesario agregarlo.

## 2. Cobertura y asignación de solicitudes

### Base operativa poniente/centro (interna)

- Base operativa aproximada: Hospital General Regional No. 1.
- Radio de referencia: aproximadamente 15 km.
- Referencia interna de municipios cercanos: Cuernavaca, Jiutepec, Emiliano Zapata, Temixco, Tepoztlán, Huitzilac y Xochitepec.
- La lista no significa que todo el territorio de cada municipio esté automáticamente cubierto; el radio es una referencia operativa.

### Base operativa oriente (interna)

- Base operativa aproximada de Luis: Hacienda San Carlos Borromeo, San Carlos/Los Arcos, Yautepec.
- Referencia interna de municipios cercanos: Cuautla, Ciudad Ayala, Yecapixtla, Oaxtepec, Lomas de Cocoyoc, Yautepec, Atlatlahucan y Tlayacapan.

### Reglas comunes

- En textos públicos se dirá que COPLA cubre **todo Morelos**. Cuando se desglose cobertura, se mostrarán solo municipios principales: Cuernavaca, Jiutepec, Temixco, Emiliano Zapata, Xochitepec, Tepoztlán, Yautepec, Cuautla, Yecapixtla, Ciudad Ayala, Tlayacapan, Atlatlahucan, Jojutla, Zacatepec, Puente de Ixtla y Tlaltizapán.
- Cuernavaca y Cuautla pueden aparecer dentro de esa lista de municipios, pero no como límite del servicio ni como etiquetas de teléfonos/botones.

- La atención será según agenda. No habrá días ni rutas públicas fijas por ahora.
- Luis podrá organizar internamente rutas o días para su área.
- Cada solicitud con pin llegará internamente a la persona cuya base esté más cercana según el punto del mapa. Sin pin, llegará al número principal y se canalizará internamente.
- No habrá excepciones por preparación o disponibilidad: si Luis o Gonzalo no está listo o disponible, se cubrirán internamente después de recibir la solicitud.
- Ninguna ubicación será rechazada automáticamente por estar fuera de cobertura.
- La página no calculará ni mencionará cargo por traslado.
- Distancia, traslado, seguridad, acceso, precio final y disponibilidad se revisarán manualmente después de recibir la ubicación.
- Si una zona no conviene o no puede atenderse, se informará sin rechazo directo, por ejemplo indicando que no hay horarios disponibles.

## 3. Cotizador con mapa

- La página se enfoca primero en la marca y el servicio; no habrá botones ni selector para elegir ciudad o área.
- El cliente podrá buscar su dirección exacta o un lugar de referencia.
- Podrá mover el pin para ajustar la ubicación.
- Habrá botón **Usar mi ubicación actual**.
- Si no encuentra su dirección, podrá fijar el pin manualmente y continuar.
- Al contactarlo se confirmará si el punto es el domicilio del servicio o solo una referencia.
- La ubicación solo se adjuntará cuando el cliente decida enviar la cotización por WhatsApp.
- Nombre: opcional.
- Datos obligatorios:
  - ubicación;
  - una o varias plagas;
  - nivel general de infestación: leve, moderado o grave;
  - tipo de inmueble;
  - número de cuartos, contando cocina, comedor y estudio como cuartos;
  - número de baños;
  - tamaño del jardín o indicar que no hay jardín.
- Metros cuadrados: opcionales.
- Al pulsar **Cotizar**, primero se mostrará la cotización estimada.
- Después aparecerá el botón para enviarla por WhatsApp.
- WhatsApp se abrirá con un mensaje redactado usando los datos seleccionados y el enlace de ubicación.
- El cliente solo verá el rango total, sin desglose de cargos internos.
- Se podrán guardar estadísticas agregadas por zona, plaga y tipo de inmueble para futuras campañas, sin guardar la dirección exacta.
- La dirección exacta no se guardará sin consentimiento y aviso de privacidad.

### Tipos de inmueble del menú

- Casa
- Departamento
- Airbnb/casa de descanso
- Negocio
- Restaurante
- Almacén
- Oficina
- Área verde
- Otro, con cuadro de texto para especificar

### Plagas del menú

- Cucarachas
- Chinches
- Alacranes
- Hormigas
- Arañas
- Mosquitos
- Moscas
- Termitas
- Roedores
- Pulgas
- Otra, con cuadro de texto para especificar

## 4. Fórmula de cotización estimada

### Precio base

- Casa pequeña, 2 cuartos, 1 baño, sin jardín, plaga común y nivel leve: **$600 MXN**.
- La misma base con jardín pequeño: **$750 MXN**.
- Precio mínimo mostrado: **$600 MXN**.

### Tamaño del inmueble

Cálculo por cuartos y baños:

```text
$600
+ $100 por cada cuarto adicional después de 2
+ $70 por cada baño adicional después de 1
```

Si el cliente proporciona metros cuadrados:

```text
metros cuadrados × $6.66
```

Para no cobrar el tamaño dos veces, se usará el mayor entre:

1. el cálculo por cuartos y baños; y
2. el cálculo por metros cuadrados.

Ejemplo: 120 m² × $6.66 = $799.20, que se redondea hacia arriba a $800 antes de jardín, plagas especiales y nivel de infestación.

### Jardín

- Sin jardín: +$0
- Jardín pequeño, hasta 30 m²: +$150
- Jardín mediano, de 31 a 80 m²: +$250
- Jardín grande, más de 80 m²: +$400

### Plagas

- El servicio general cubre varias plagas sin cargo por cada una.
- Cargos adicionales internos, no desglosados al cliente:
  - Chinches: +$80
  - Pulgas: +$80
  - Roedores: +$40
- Las demás plagas del menú no suman cargo adicional automático.
- Termitas requieren visita de valoración y no mostrarán precio automático.
- Cualquier ajuste final se verá directamente con el cliente.

### Nivel de infestación

El nivel será uno general para todas las plagas seleccionadas:

- Leve: precio base
- Moderado: +10%
- Grave: +20%

El porcentaje está sujeto a confirmación durante la inspección.

### Tipo de inmueble

Se usará la misma fórmula para:

- casa;
- departamento;
- Airbnb/casa de descanso;
- oficina;
- negocio pequeño.

No se mostrará precio automático para:

- industria;
- salones;
- jardines o áreas verdes como inmueble principal;
- restaurantes;
- almacenes;
- hoteles;
- escuelas;
- termitas;
- tipo de inmueble “otro”.

Esos casos se enviarán para revisión manual.

En casa particular, casa de descanso o Airbnb, el número de plantas, la cochera y una bodega doméstica no modificarán el cálculo automático. Si esos elementos pertenecen a otro tipo de inmueble, podrán afectar el precio y se revisarán manualmente al contactar al cliente.

### Orden del cálculo

1. Calcular tamaño por cuartos/baños.
2. Si hay metros cuadrados, calcular m² × $6.66.
3. Tomar el mayor de ambos resultados.
4. Sumar jardín.
5. Sumar cargos internos por chinches, pulgas o roedores si aplica.
6. Aplicar porcentaje por nivel de infestación.
7. Redondear el cálculo hacia arriba al múltiplo de $10 más cercano. Si ya es un monto cerrado, se conserva.
8. Formar el rango mostrado.

### Rango mostrado

- Límite inferior: cálculo − $50, sin bajar de $600.
- Límite superior: cálculo + 25%.
- Ambos límites se redondean hacia arriba al múltiplo de $10 más cercano.
- Formato exacto: **Cotización estimada: A partir de X–Y MXN.**
- Debajo se mostrará: **Precio sujeto a confirmación durante la visita.**
- No se publicará una vigencia para la cotización estimada.

Ejemplos:

- Cálculo $600 → Cotización estimada: A partir de $600–$750 MXN.
- Cálculo $800 → Cotización estimada: A partir de $750–$1,000 MXN.
- Cálculo $1,200 → Cotización estimada: A partir de $1,150–$1,500 MXN.

## 5. Servicios y confianza

- Se mostrarán todos los servicios, comenzando por los más comunes o comerciales.
- Habrá servicio preventivo y correctivo. El correctivo podrá tratarse como urgencia según lo que necesite el cliente.
- Habrá planes recurrentes mensuales, trimestrales y semestrales, sujetos a las necesidades del cliente.
- La garantía general ofrece protección de 2 a 3 meses para la gran mayoría de plagas domésticas. Puede variar según las condiciones del lugar y el cumplimiento de las indicaciones.
- Se publicará una garantía de 21 días sin ver plagas, siempre que el cliente siga las instrucciones dejadas.
- Si el cliente corrige las áreas de oportunidad y sigue las indicaciones, se reaplicará sin costo en las áreas problemáticas.
- La garantía puede invalidarse si se mantiene suciedad o áreas de oportunidad, o si se ignoran las recomendaciones e instrucciones del servicio.
- Antes del servicio, el cliente debe guardar alimentos y dejar el lugar lo más aseado posible. No debe limpiar después de la aplicación porque podría remover o neutralizar el activo. Las indicaciones adicionales dependen de la plaga y se informan con anticipación.
- Redacción aprobada: “Buscamos opciones sin olor y que no dejen manchas, adecuadas para hogares con niños pequeños o mascotas. Si alguna persona no puede salir del domicilio por una condición médica o por edad avanzada, buscamos alternativas para realizar el servicio con el mayor cuidado y comodidad posible. El técnico te indicará la mejor opción según tu caso.” La alternativa concreta se definirá según el caso, producto y etiqueta, sin prometer cero riesgo absoluto.
- El certificado foliado se entregará solo cuando el cliente o negocio lo solicite.
- Se mostrarán reseñas propias y se enlazarán reseñas de Google. El carrusel debe identificar la fuente, permitir avanzar o retroceder, pausarse y no depender solo del movimiento automático.
- Se conserva Firebase para reseñas propias. Se publican de inmediato; Luis y Gonzalo podrán eliminar cualquiera si es necesario.
- Nombre, zona y tipo de servicio opcionales; estrellas y comentario obligatorios. Se permitirán reseñas anónimas.
- Mostrar las 20 reseñas propias más recientes. Protección contra spam con límite de envíos y captcha invisible o simple.
- Promedio combinado de reseñas propias y Google, ponderado por cantidad de reseñas de cada fuente. Perfil de Google: https://maps.app.goo.gl/eN7FRjRAnjqSqHeg8 — “Fumigaciones en Cuernavaca | Copla”, 4.9 estrellas con 45 opiniones en captura del 2026-12-29; sitio mostrado: fumigadores.top.
- Después del servicio se invitará a reseñar principalmente en Google y también en la página.
- La licencia sanitaria queda pendiente de confirmar antes de publicarla y debe marcarse con `TODO-LUIS`.
- Luis buscará fotografías reales y después indicará la carpeta donde están.

## 6. Productos preparados para venta

- El producto llevará la marca COPLA. Por ahora solo se mostrarán dos productos; después podrán integrarse más.
- Interior: Aplicación Profesional, atomizador verde con fipronil, fórmula lista para usar para interiores, hogar y áreas residenciales. Plagas declaradas: cucarachas alemana y americana, hormigas, arañas, tijerillas, pescaditos de plata y otros insectos rastreros de interior. Residual declarado: 3 a 4 semanas en superficies interiores no lavadas constantemente.
- Exterior: Aplicación Urbana/Refuerzo, atomizador azul con cipermetrina, fórmula lista para usar para exteriores, perímetros, patios, registros y coladeras. Plagas declaradas: cucaracha de drenaje/americana, alacranes, hormigas de jardín, grillos, moscas, mosquitos y plagas rastreras de exterior. Residual declarado: 3 a 4 semanas en condiciones secas.
- Reaplicación recomendada: cada semana en áreas de alta actividad, monitorear y después espaciar a cada 15 días o hasta un mes según reaparezca actividad. Un litro puede durar aproximadamente 1 a 2 meses según áreas/actividad, o más de 2 meses con uso esporádico y moderado.
- Habrá servicio de relleno con costo menor y garantía por atomizador defectuoso; se probará funcionamiento al entregar. Falta definir costo exacto del relleno y condiciones/tiempo de garantía.
- Caducidad y lote se agregarán al preparar el producto para control de producción e intentar metodología PEPS. Las etiquetas se harán después con información proporcional a la ficha técnica.
- Antes de publicar instrucciones y tiempos de reingreso, deben conciliarse con la etiqueta del producto final y las fichas de los concentrados. No prometer seguridad absoluta para niños o mascotas.
- Precios: presentación de 1 L por $100 MXN y de 1.5 L por $120 MXN.
- Mayoreo para cualquier persona que lo solicite: $85 MXN por litro desde exactamente 5 litros y $75 MXN por litro desde exactamente 10 litros. Aplica igual al producto verde y azul y a cualquier presentación, según total de litros. Para cantidades grandes se podrá considerar descuento adicional y entrega en cubeta o bidones de 10 litros.
- Disponibilidad pública en todo Morelos, según ubicación, ruta y agenda. Por el momento la venta será bajo pedido por WhatsApp indicando tipo de producto, cantidad y ubicación; próximamente se incluirá Mercado Libre. Entrega sin costo al día siguiente si la agenda lo permite y máximo en 2 a 3 días según carga de trabajo. En compra mínima lejana se entregará cuando convenga por ruta/distancia; si está cerca, en corto tiempo. Pedidos de mayoreo tendrán prioridad de entrega donde indique el cliente.
- Zonas exactas, forma de pago, costo de relleno, concentración final, rendimiento por superficie y advertencias completas siguen pendientes y deben marcarse con `TODO-LUIS`.

## 7. Comentarios en el código

Cada regla importante debe tener un comentario breve junto al código que la aplica. El comentario debe explicar:

- qué hace esa parte;
- qué regla de este archivo está aplicando;
- qué dato falta, si aplica, usando `TODO-LUIS`.

Ejemplo:

```js
// REGLA: usar el mayor entre cuartos/baños y m² para no cobrar dos veces el tamaño.
// Ver REGLAS.md, sección 4.
```

## 8. Pendientes relacionados

- Revisar el proyecto existente de Google/Firebase antes de decidir si se reutiliza o se crea uno nuevo.
- Dominio principal pendiente de hablar con Gonzalo; por ahora se seguirá usando plagascuernavaca.com. Rediseño verde/negro/naranja terracota, menú Inicio/Servicios/Plagas/Contacto; cobertura, reseñas y preguntas frecuentes dentro de Inicio; productos dentro de Servicios; aviso de privacidad y panel enlazados en el pie de todas las páginas; sin medición de visitas/clics por el momento; panel privado en `/panel` protegido y construido al final. Carpeta local de imágenes: `\Desktop\Visual studio\web-plagas-main\imagenes`.
- Expediente de clientes con Firebase Auth/Firestore desde el inicio: el cliente enviará datos de facturación por formulario sin crear cuenta. Se guardarán nombre, teléfono, zona/dirección del servicio, RFC/datos fiscales, servicios realizados, monto cobrado, medio de pago, próxima visita y notas. Luis y Gonzalo podrán ver/editar todos los clientes y registrar también quienes no pidan factura; cada alta, modificación o baja guardará quién la hizo. Habrá recordatorios de próxima aplicación y exportación a Excel/CSV. Si un cliente no tiene actualización después de 6 meses, se preguntará si se desea eliminarlo, sin borrar automáticamente. Las estadísticas agregadas del cotizador se consultarán en el mismo panel privado, junto con clientes, servicios y reseñas.
