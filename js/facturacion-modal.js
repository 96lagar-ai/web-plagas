// Facturación como ventana modal sobre la página actual; el formulario sigue en facturacion.html.
(() => {
  const dialog = document.createElement('dialog');
  dialog.className = 'invoice-dialog';
  dialog.innerHTML = '<button class="invoice-close" type="button" aria-label="Cerrar facturación">×</button><iframe title="Datos de facturación" src="facturacion.html?modal=1"></iframe>';
  document.body.appendChild(dialog);
  const close = () => dialog.close();
  dialog.querySelector('.invoice-close').addEventListener('click', close);
  dialog.addEventListener('click', (e) => { if (e.target === dialog) close(); });
  document.querySelectorAll('a[href="facturacion.html"]').forEach((a) => {
    a.addEventListener('click', (e) => { e.preventDefault(); dialog.showModal(); });
  });
  window.addEventListener('message', (e) => {
    if (e.origin === location.origin && e.data === 'copla-facturacion-enviada') close();
  });
})();
