// === Modal del carrito ===
const modalCarrito = document.getElementById('modalCarrito');
const carritoIcono = document.querySelector('.fa-shopping-cart');
const btnCerrarCarrito = document.getElementById('cerrarCarrito');
const btnContinuarCompra = document.getElementById('btnContinuarCompra');

// === Abrir modal del carrito ===
if (carritoIcono) {
  carritoIcono.addEventListener('click', () => {
    modalCarrito.style.display = 'flex';
  });
}

// === Cerrar modal del carrito ===
if (btnCerrarCarrito) {
  btnCerrarCarrito.addEventListener('click', () => {
    modalCarrito.style.display = 'none';
  });
}

// === Simular la compra ===
if (btnContinuarCompra) {
  btnContinuarCompra.addEventListener('click', () => {
    const metodo = document.getElementById('metodoPago').value;
    if (!metodo) {
      alert('Por favor, selecciona un método de pago.');
      return;
    }
    alert(`Compra simulada con éxito usando: ${metodo.toUpperCase()}. ¡Gracias por tu compra!`);
    modalCarrito.style.display = 'none';
  });
}

// === Cerrar al hacer clic fuera del modal ===
window.addEventListener('click', (e) => {
  if (e.target === modalCarrito) modalCarrito.style.display = 'none';
});