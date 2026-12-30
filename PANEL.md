# Panel privado COPLA — puesta en marcha

## Qué incluye
- Inicio de sesión con Firebase Authentication (sin registro público).
- Clientes con o sin factura, búsqueda, edición, eliminación y exportación CSV para Excel.
- Servicios por cliente: fecha, plagas, monto cobrado, medio de pago, próxima visita y descripción.
- Recordatorios de visitas vencidas o dentro de 14 días.
- Aviso de clientes sin actualización por más de 6 meses, sin borrado automático.
- Solicitudes públicas de facturación sin cuenta en `facturacion.html`.
- Estadísticas agregadas del cotizador sin nombre, dirección ni coordenadas.
- Eliminación de reseñas del sitio desde el panel.
- Auditoría de altas, modificaciones y bajas con usuario y fecha.

## Activación en Firebase (una sola vez)
1. Firebase Console → proyecto `web-exterminador` → Authentication → Comenzar.
2. Método de acceso → Correo electrónico/contraseña → Habilitar.
3. Usuarios → Agregar usuario: crear la cuenta de Luis y, cuando corresponda, la de Gonzalo. Usar contraseñas fuertes y distintas; no compartirlas por chat.
4. Las cuentas autorizadas son `luis@copla.com` y `gonzalo@copla.com`, ya escritas en `firestore.rules`. Son identificadores de acceso; la recuperación por correo solo funcionará si esos buzones existen. Si se olvida una contraseña, se puede restablecer desde Firebase Authentication → Usuarios → menú del usuario.
5. Firestore Database → Reglas → pegar todo `firestore.rules` → Publicar.
6. En la copia local, Git Pull, abrir `panel/index.html` con Live Server e iniciar sesión.
7. Crear un cliente de prueba, registrar un servicio, cerrar sesión y volver a entrar. Después eliminar el cliente de prueba desde el panel.
8. Probar `facturacion.html` con datos de prueba y confirmar que la solicitud aparece en el panel; luego marcarla atendida o convertirla y eliminar el cliente de prueba.

## Seguridad y respaldo pendientes
- Activar verificación en dos pasos en las cuentas Google/Firebase de Luis y Gonzalo cuando sea posible.
- Exportar clientes periódicamente desde el panel y guardar el CSV en un lugar privado.
- Definir respaldo programado de Firestore antes de depender del panel para operación diaria.
- Agregar captcha/App Check a reseñas, facturación y estadísticas antes del lanzamiento público.
