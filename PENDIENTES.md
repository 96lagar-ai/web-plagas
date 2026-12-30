# Pendientes de web-plagas

Este archivo es nuestra lista de control local. No forma parte del contenido visible de la página.
Antes de subir los cambios a GitHub, revisaremos cada punto y marcaremos lo completado.

## Decisiones ya tomadas

- [x] Trabajar localmente en Visual Studio Code y subir a GitHub al final.
- [x] La página se enfocará primero en la marca y el servicio ofrecido.
- [x] No habrá botones para elegir Cuernavaca o Cuautla.
- [x] El visitante escribirá su domicilio o zona y lo ubicará en un mini mapa.
- [x] Debajo del mapa habrá un botón **Cotizar**.
- [x] La ubicación del mapa solo se adjuntará cuando el visitante pulse **Cotizar**.
- [x] La cotización se mostrará como: **Cotización estimada: A partir de X–Y MXN.**
- [x] Se aclarará que el precio exacto requiere contactar al negocio.
- [x] Se incluirán Cuernavaca, Cuautla y alrededores aunque falten datos por confirmar.
- [x] Todo dato faltante se marcará con `TODO-LUIS` en el código y en este archivo.

## 1. Marca y datos generales

- [x] La marca principal será **COPLA**. Por el momento ya no se usará el nombre El Exterminador en la página.
- [x] El eslogan seguirá siendo **“Cazamos la plaga, protegemos tu hogar”**.
- [ ] Crear o confirmar correo definitivo de COPLA. Mientras tanto se usará un correo provisional inventado y se marcará con `TODO-LUIS` en el código.
- [x] Facebook seguirá temporalmente como **PlagasCuernavaca**; marcar con `TODO-LUIS` para sustituirlo cuando se trabaje la página.
- [x] Instagram seguirá temporalmente como **@luis.plagas**; marcar con `TODO-LUIS` para sustituirlo cuando se trabaje la cuenta.
- [x] Se mostrarán dos teléfonos visibles: uno para el área Cuautla y otro para el área Cuernavaca.
- [x] El botón fijo de WhatsApp usará por defecto el número del área Cuernavaca.
- [x] Cada cotización se enviará al área operativa más cercana según la ubicación fijada en el mapa; no se alternará ni duplicará.
- [x] Luis atiende el área Cuautla y alrededores; Gonzalo atiende el área Cuernavaca y alrededores.
- [x] Ambos números tienen WhatsApp activo.
- [x] Horario principal: lunes a viernes de 8:00 a 18:00 h y sábado de 9:00 a 16:00 h.
- [x] Se aceptan servicios fuera del horario principal agendando con anticipación.
- [x] Las dudas y cotizaciones pueden solicitarse a cualquier hora; se contactará lo antes posible.
- [x] Tiempo objetivo interno de contacto: aproximadamente una hora. No se prometerá al cliente.
- [x] El cliente verá que se le contactará enseguida o lo más pronto posible, dentro y fuera del horario principal, sin promesa de tiempo exacto.
- [x] Métodos de pago: efectivo y transferencia.
- [x] Se ofrece factura para cualquier servicio.
- [x] La página no dirá “precios más IVA”. Al solicitar factura se revisará cada caso: algunos precios ya contemplan IVA y en otros, especialmente servicios pequeños, se avisará si debe agregarse.

## 2. Cobertura

### Cuernavaca y alrededores

- [x] Base operativa aproximada: Hospital General Regional No. 1, entre Cuernavaca centro y Jiutepec centro.
- [x] Radio de referencia: aproximadamente 15 km desde esa base.
- [x] Lista pública aprobada: Cuernavaca, Jiutepec, Emiliano Zapata, Temixco, Tepoztlán, Huitzilac y zonas cercanas de Xochitepec.
- [x] Atención según agenda; no habrá días ni rutas públicas fijas por ahora.
- [x] La página no calculará ni mostrará cargo por distancia.
- [x] Estar fuera del radio no rechazará la solicitud.

### Cuautla y oriente de Morelos

- [x] Municipios y zonas confirmados: Cuautla, Ciudad Ayala, Yecapixtla, Oaxtepec, Lomas de Cocoyoc, Yautepec, Atlatlahucan y Tlayacapan.
- [x] Base operativa aproximada de Luis: Hacienda San Carlos Borromeo, en San Carlos/Los Arcos, Yautepec.
- [x] Atención general según agenda; Luis podrá organizar internamente rutas o días por distancia.
- [x] La página no calculará ni mostrará cargo por distancia.
- [x] La cobertura de Cuautla se mostrará activa desde ahora. Las solicitudes llegarán siempre a Luis si corresponden a su área, aunque todavía no esté listo.
- [ ] Completar datos que dependan de la reunión con Gonzalo.
- [ ] Confirmar licencia sanitaria y responsable técnico aplicables.
- [ ] Confirmar certificados foliados y condiciones para negocios.

### Reglas comunes de cobertura

- [x] La cobertura servirá para determinar el área operativa más cercana y enviar la solicitud al número correspondiente, sin excepciones por disponibilidad o preparación.
- [x] Si Luis o Gonzalo no está listo o disponible, se cubrirán internamente entre ellos después de recibir la solicitud.
- [x] Ninguna ubicación será rechazada automáticamente por estar fuera de cobertura.
- [x] Después de Cotizar, el mensaje indicará que se contactará lo más pronto posible.
- [x] Luis y Gonzalo revisarán internamente ubicación, distancia, traslado, seguridad y acceso antes de confirmar precio o disponibilidad.
- [x] Si una zona no conviene o no puede atenderse, se informará sin rechazo directo, por ejemplo indicando que no hay horarios disponibles.

## 3. Cotizador con mapa

- [ ] Crear proyecto o seleccionar proyecto existente en Google Cloud.
- [ ] Activar facturación de Google Maps Platform.
- [ ] Activar Maps JavaScript API.
- [ ] Activar Places API para sugerencias de direcciones.
- [ ] Evaluar si Routes API sigue siendo necesaria; por ahora la distancia no modificará el precio mostrado y solo se usará internamente al revisar la ubicación.
- [ ] Crear clave API.
- [ ] Restringir la clave al dominio de la página.
- [ ] Restringir la clave solo a las APIs necesarias.
- [ ] Configurar cuotas y alertas de gasto.
- [x] Base de Cuernavaca: Hospital General Regional No. 1, con radio aproximado de 15 km.
- [x] Base de Cuautla: Hacienda San Carlos Borromeo, San Carlos/Los Arcos, Yautepec.
- [x] La ubicación se comparará con ambas bases para enviarla al área más cercana.
- [x] Fuera de cobertura no se rechazará; se mostrará que se contactará lo más pronto posible.
- [x] El cliente podrá buscar dirección exacta o un lugar de referencia.
- [x] Podrá mover el pin para ajustar la ubicación.
- [x] Habrá botón **Usar mi ubicación actual**.
- [x] Si no encuentra su dirección, podrá fijar el pin manualmente y continuar.
- [x] Al contactarlo se confirmará si el punto es el domicilio del servicio o solo una referencia.
- [x] Nombre opcional.
- [x] Datos obligatorios: ubicación, una o varias plagas, nivel leve/moderado/grave, tipo de inmueble, número de cuartos, número de baños y si hay jardín.
- [x] Para contar cuartos se incluyen cocina, comedor y estudio.
- [x] Metros cuadrados opcionales si el cliente conoce el dato.
- [x] WhatsApp se abrirá con un mensaje redactado usando los datos seleccionados y el enlace de ubicación.
- [x] El nivel de infestación será uno general para todas las plagas seleccionadas.
- [x] Al pulsar Cotizar se mostrará primero la cotización estimada y después el botón para enviarla por WhatsApp.
- [x] Se guardarán estadísticas agregadas por zona, plaga y tipo de inmueble para futuras campañas, sin guardar dirección exacta.
- [ ] Definir acceso privado de Luis y Gonzalo para consultar estadísticas.
- [x] La dirección exacta no se guardará sin consentimiento.
- [ ] Revisar el proyecto existente de Google/Firebase antes de decidir si se reutiliza o se crea uno nuevo.

## 4. Fórmula de cotización estimada

Fórmula inicial acordada:

`Precio estimado mostrado = servicio base + ajuste por inmueble/plaga`

La distancia y el traslado no se calcularán ni se mencionarán en la página. Luis o Gonzalo los revisarán y explicarán al contactar al cliente, antes de confirmar el precio exacto.

Reglas definidas:

- [x] Tipos de inmueble: casa, departamento, Airbnb/casa de descanso, negocio, restaurante, almacén, oficina, área verde y otro con texto libre.
- [x] Plagas: cucarachas, chinches, alacranes, hormigas, arañas, mosquitos, moscas, termitas, roedores, pulgas y otra con texto libre.
- [x] Base: casa pequeña, 2 cuartos, 1 baño, sin jardín, plaga común y nivel leve = $600 MXN.
- [x] La misma base con jardín pequeño = $750 MXN.
- [x] Cada cuarto adicional suma aproximadamente $100 MXN.
- [x] Cada baño adicional suma aproximadamente $70 MXN.
- [x] Jardín: sin jardín +$0; pequeño hasta 30 m² +$150; mediano de 31 a 80 m² +$250; grande más de 80 m² +$400.
- [x] Si se proporcionan metros cuadrados, la referencia será $6.66 MXN por m².
- [x] Se usará el mayor entre el cálculo por cuartos/baños y m² × $6.66 para no cobrar dos veces el tamaño.
- [x] El servicio general cubre varias plagas sin cargo por cada una.
- [x] Cargos adicionales internos, no desglosados al cliente: chinches +$80, roedores +$40 y pulgas +$80 MXN.
- [x] Termitas requieren visita de valoración y no mostrarán precio automático.
- [x] Nivel leve: precio base; moderado: +10%; grave: +20%, sujeto a inspección.
- [x] Ejemplo de rango: si el cálculo da $800, mostrar $750–$1,000 MXN.
- [x] Rango general: límite inferior cálculo − $50 sin bajar de $600; límite superior cálculo + 25%; ambos redondeados hacia arriba a múltiplos de $10.
- [x] Redondear hacia arriba al múltiplo de $10 más cercano; un monto ya cerrado se conserva.
- [x] Precio mínimo mostrado: $600 MXN.
- [x] No mostrar precio automático para industria, salones, jardines/áreas verdes como inmueble principal, restaurantes, almacenes, hoteles, escuelas o termitas.
- [x] La distancia no formará parte del cálculo mostrado en la página.
- [x] Misma fórmula para casa, departamento, Airbnb/casa de descanso, oficina y negocio pequeño; “otro” requiere revisión manual.
- [x] En casa particular, casa de descanso o Airbnb, plantas, cochera y bodega doméstica no modifican el cálculo automático; en otros inmuebles se revisan manualmente.
- [x] No se publicará vigencia para la cotización estimada.
- [x] Texto aclaratorio: “Precio sujeto a confirmación durante la visita.”
- [x] Crear `REGLAS.md` como guía interna y comentar cada regla importante junto al código que la aplique.

## 5. Servicios y confianza

- [x] Mostrar todos los servicios, comenzando por los más comunes o comerciales.
- [x] Ofrecer servicio preventivo y correctivo. El correctivo podrá tratarse como urgencia según lo que necesite el cliente.
- [x] Ofrecer planes recurrentes mensuales, trimestrales y semestrales, sujetos a las necesidades del cliente.
- [x] Garantía general: protección de 2 a 3 meses para la gran mayoría de plagas domésticas, según condiciones del lugar y cumplimiento de indicaciones.
- [x] Si el cliente corrige las áreas de oportunidad y sigue las indicaciones, se reaplicará sin costo en las áreas problemáticas.
- [x] La garantía puede invalidarse si se mantiene suciedad o áreas de oportunidad, o si se ignoran las recomendaciones e instrucciones del servicio.
- [x] Publicar garantía de 21 días sin ver plagas, siempre que el cliente siga las instrucciones dejadas, además de la protección general de 2 a 3 meses según condiciones.
- [x] Antes del servicio, el cliente debe guardar alimentos y dejar el lugar lo más aseado posible. No debe limpiar después de la aplicación porque podría remover o neutralizar el activo; indicaciones adicionales dependen de la plaga y se informan con anticipación.
- [x] Publicar que se buscan opciones sin olor y que no dejen manchas, adecuadas cuando hay niños pequeños o mascotas. Si una persona no puede salir por condición médica o vejez, se buscarán alternativas para que no sea necesario salir del domicilio, apoyadas por el cuidado del técnico durante el servicio. La alternativa concreta se definirá según el caso, producto y etiqueta, sin prometer cero riesgo absoluto.
- [ ] Licencia sanitaria: mostrarla está pendiente hasta confirmar datos y autorización para publicarla; marcar con `TODO-LUIS`.
- [x] Certificado foliado solo cuando el cliente o negocio lo solicite.
- [ ] Luis buscará fotografías reales y después indicará la carpeta donde están.
- [x] Mostrar reseñas propias y enlazar reseñas de Google; usar carrusel accesible con controles y pausa, sin mezclar fuentes sin identificarlas.
- [ ] Confirmar lista exacta y orden final de servicios que aparecerán.

## 6. Productos

Información recibida el 2026-12-29:

- [x] Interior: El Exterminador Aplicación Profesional, atomizador verde de 1 L, fipronil, fórmula lista para usar; plagas, aplicación, reingreso declarado de 20 a 30 minutos y residual de 3 a 4 semanas.
- [x] Exterior: El Exterminador Aplicación Urbana/Refuerzo, atomizador azul de 1 L, cipermetrina, fórmula lista para usar; plagas, aplicación, reingreso declarado de 30 a 45 minutos y residual de 3 a 4 semanas.
- [x] Instrucciones generales de almacenamiento y precauciones básicas recibidas.
- [x] Presentaciones y precios: 1 L por $100 MXN y 1.5 L por $120 MXN.
- [x] Por ahora solo se mostrarán los productos verde y azul; después podrán integrarse más.
- [x] Mayoreo para cualquier persona que lo solicite: $85 MXN por litro desde exactamente 5 litros y $75 MXN por litro desde exactamente 10 litros. Aplica igual al producto verde y azul y a cualquier presentación, según total de litros.
- [x] Para cantidades grandes se podrá considerar descuento adicional y entrega en cubeta o bidones de 10 litros.
- [x] Por el momento no se enlazará página de puntos de venta; la venta será bajo pedido por WhatsApp indicando tipo de producto, cantidad y ubicación. Próximamente Mercado Libre.
- [x] Disponibilidad en Cuernavaca y Cuautla. Pedidos por WhatsApp; entrega sin costo al día siguiente si la agenda lo permite y máximo en 2 a 3 días según carga de trabajo. En compra mínima lejana se entregará cuando convenga por ruta/distancia; si está cerca, en corto tiempo. Pedidos de mayoreo tendrán prioridad de entrega donde indique el cliente.
- [ ] Confirmar zonas exactas de entrega y pago anticipado o contra entrega.
- [x] El producto llevará la marca COPLA, igual que la página principal.
- [x] Reaplicación recomendada: cada semana en áreas de alta actividad, monitorear y después espaciar a cada 15 días o hasta un mes según reaparezca actividad. Un litro puede durar aproximadamente 1 a 2 meses según áreas/actividad, o más de 2 meses con uso esporádico y moderado.
- [x] Habrá servicio de relleno con costo menor y garantía por atomizador defectuoso; se probará funcionamiento al entregar.
- [ ] Definir costo exacto del relleno y condiciones/tiempo de garantía del atomizador.
- [x] Caducidad y lote se agregarán al preparar el producto para control de producción e intentar metodología PEPS. Las etiquetas se harán después con información proporcional a la ficha técnica.
- [ ] Confirmar concentración final ya diluida y rendimiento por superficie.
- [ ] Completar etiqueta/advertencias: equipo de protección, niños, mascotas, peces/estanques, alimentos, plantas, superficies delicadas, primeros auxilios, intoxicación, derrames, envase vacío y almacenamiento.
- [ ] Revisar compatibilidad de reingreso y uso doméstico con las fichas de los concentrados: FIPRAX CE indica reentrada de 2 horas o al secar; CYNOFF CE indica uso exclusivo por aplicadores autorizados, equipo de protección, no almacenar en casas habitación y reentrada tras 2 horas cerradas más 30 minutos de ventilación. No publicar tiempos menores sin sustento de etiqueta del producto final.
- [ ] Confirmar registro/etiquetado aplicable al producto ya preparado y datos del responsable, fabricante o distribuidor que deben mostrarse.
- [ ] Corregir imágenes: textos pequeños ilegibles, “Changed to 32”, equivalencia de 1 L y teléfono/brand final.

## 7. Firebase y reseñas

Firebase se usa actualmente para guardar y mostrar reseñas mediante Firestore.

- [x] Conservar Firebase para reseñas propias.
- [ ] Revisar reglas de seguridad de Firestore.
- [ ] Evitar que el texto de reseñas se inserte como HTML.
- [x] Las reseñas se publicarán de inmediato; Luis y Gonzalo podrán eliminar cualquiera si es necesario.
- [x] Nombre, zona y tipo de servicio opcionales; estrellas y comentario obligatorios. Se permitirán reseñas anónimas.
- [x] Mostrar las 20 reseñas propias más recientes en carrusel.
- [x] Protección contra spam con límite de envíos y captcha invisible o simple, además de eliminación manual por Luis/Gonzalo.
- [x] Promedio combinado de reseñas propias y Google, calculado ponderando por cantidad de reseñas de cada fuente.
- [x] Perfil de Google proporcionado por Luis: https://maps.app.goo.gl/eN7FRjRAnjqSqHeg8 — “Fumigaciones en Cuernavaca | Copla”, 4.9 estrellas con 45 opiniones en captura del 2026-12-29; sitio mostrado: fumigadores.top.
- [ ] Obtener Place ID y definir si promedio/cantidad de Google se actualizarán con Places API o manualmente.
- [x] Después del servicio se invitará a reseñar principalmente en Google y también en la página.
- [ ] Corregir el promedio cuando no existan reseñas.
- [x] Enlazar reseñas de Google y mostrar también reseñas propias en carrusel identificado por fuente.
- [ ] Confirmar que no se guardarán direcciones exactas de cotización sin consentimiento.

## 8. Expediente de clientes e información de facturación (etapa posterior)

- [x] El cliente enviará datos de facturación mediante formulario sin crear cuenta.
- [x] Datos a guardar: nombre, teléfono, zona/dirección del servicio, RFC y datos fiscales, servicios realizados, monto cobrado, medio de pago, próxima visita y notas.
- [ ] Definir consentimiento y aviso de privacidad.
- [x] Luis y Gonzalo podrán ver y editar todos los clientes; cada alta, modificación o baja guardará quién la hizo.
- [x] También podrán registrar clientes que no pidan factura.
- [x] Recordatorios de seguimiento para próxima aplicación.
- [x] Exportar clientes a Excel/CSV.
- [x] Luis o Gonzalo podrán eliminar datos; si un cliente no tiene actualización después de 6 meses, se preguntará si se desea eliminarlo, sin borrar automáticamente.
- [x] Construir desde el inicio con Firebase Auth/Firestore.
- [x] Las estadísticas agregadas del cotizador se consultarán en el mismo panel privado, junto con clientes, servicios y reseñas.
- [ ] Activar Firebase Authentication, crear cuentas de Luis/Gonzalo, reemplazar correos administradores en `firestore.rules`, publicar reglas y probar el panel según `PANEL.md`. Definir respaldo programado y captcha/App Check antes del lanzamiento.

## 9. Diseño, dominio y correcciones técnicas

- [ ] Dominio principal pendiente de hablar con Gonzalo: Luis quiere comprar otro dominio con COPLA o seguir con plagascuernavaca.com; por ahora se seguirá usando plagascuernavaca.com.
- [x] Rediseñar con verde, negro y naranja terracota o combinación equivalente propuesta por Romo.
- [x] Carpeta local de imágenes indicada por Luis: `\Desktop\Visual studio\web-plagas-main\imagenes`.
- [x] Sitio reducido a páginas separadas principales: Inicio, Servicios, Plagas y Contacto. Cobertura, reseñas y preguntas frecuentes dentro de Inicio; productos dentro de Servicios; aviso de privacidad y panel enlazados en el pie de todas las páginas.
- [x] Luis compartió referencia anterior: `index.html`, `servicios.html`, `plagas.html`, `contacto.html`, `css/styles.css`, `js/app.js` e `img/`. Reutilizar estructura multipágina, navegación responsive, catálogo/filtros/ficha de plagas, prellenado por URL, validación y resumen WhatsApp; corregir marca/zona, garantía, seguridad absoluta, correo, teléfonos, colores y campos según reglas actuales.
- [x] No medir visitas ni clics por el momento; quizá implementarlo después.
- [x] Optimizar imágenes si ayuda sin ser contraproducente.
- [x] Aviso de privacidad visible siempre en el pie de página.
- [x] Panel privado en `/panel`, protegido con Firebase Auth.
- [x] Construir todo el sitio y dejar el panel al final. Luis probará en Visual Studio Code y al final se revisará todo antes de subir.

- [ ] Quitar la carga duplicada de `js/main.js`.
- [ ] Separar la lógica JavaScript por función.
- [ ] Mover estilos repetidos a `css/style.css`.
- [ ] Eliminar código y archivos que ya no se usen.
- [ ] Optimizar portada, galería y animación del técnico.
- [ ] Agregar carga diferida de imágenes.
- [ ] Agregar dimensiones de imágenes para evitar saltos visuales.
- [ ] Mejorar accesibilidad de botones, pestañas, estrellas y galería.
- [ ] Agregar descripción meta.
- [ ] Agregar imagen para compartir en redes sociales.
- [ ] Agregar favicon.
- [ ] Agregar datos estructurados de negocio local.
- [ ] Crear sitemap y revisar robots.txt.
- [ ] Medir clics de cotización y origen de visitas solo si Luis decide implementarlo después.

### Orden de implementación acordado

Bloques 1 a 9 cerrados en definición el 2026-12-29. Las dudas nuevas se resolverán durante la implementación.

1. Preparar carpeta de trabajo, copia de respaldo, `PENDIENTES.md` y `REGLAS.md` actualizados.
2. Crear base visual compartida: colores verde/negro/terracota, encabezado, menú, pie, botones y responsive.
3. Construir Inicio con cotizador prototipo, cobertura, confianza, reseñas y preguntas frecuentes.
4. Construir Servicios con productos en `servicios.html#productos`.
5. Construir Plagas reutilizando catálogo, filtros, fichas y selección.
6. Construir Contacto con quiénes somos, teléfonos, horarios y acceso al cotizador.
7. Conectar Google Maps/API con guía paso a paso y probar fórmula/enrutamiento WhatsApp.
8. Conectar Firebase para reseñas seguras y promedio combinado con Google.
9. Crear aviso de privacidad y enlazarlo en todos los pies.
10. Optimizar imágenes, accesibilidad, SEO técnico y pruebas en computadora/celular.
11. Construir al final panel privado `/panel` con Firebase Auth/Firestore: clientes, servicios, estadísticas y reseñas.
12. Revisar todos los `TODO-LUIS`, probar completo y subir a GitHub solo después de aprobación de Luis.

## 10. Revisión antes de subir a GitHub

- [ ] Probar en computadora.
- [ ] Probar en celular.
- [ ] Probar buscador de direcciones y pin del mapa.
- [ ] Probar ubicaciones dentro y fuera de cobertura.
- [ ] Probar botón **Cotizar** y mensaje generado.
- [ ] Probar productos, galería, preguntas frecuentes y reseñas.
- [ ] Buscar todos los comentarios `TODO-LUIS`.
- [ ] Revisar que no queden datos inventados o precios sin confirmar.
- [ ] Revisar ortografía y enlaces.
- [ ] Confirmar qué pendientes pueden publicarse y cuáles deben ocultarse.
- [ ] Subir cambios a GitHub solo después de esta revisión.


## Corrección de cobertura pública — 2026-12-30

- [x] El mensaje público cambió a cobertura en **todo el estado de Morelos**.
- [x] Se retiraron las etiquetas Cuernavaca/Cuautla de hero, cotizador, tarjetas, botones, teléfonos y pie.
- [x] El desglose público muestra solo municipios principales; Cuernavaca y Cuautla quedan únicamente como municipios dentro de la lista.
- [x] Sin pin, la cotización se envía al número principal y se canaliza internamente; con pin se mantiene la asignación interna por cercanía.
