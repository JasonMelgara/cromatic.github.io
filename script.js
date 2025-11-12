document.addEventListener('DOMContentLoaded', () => {
  // Modales (usa los ids tal como están en tu HTML)
  const loginModal = document.getElementById('loginModal');         // id="loginModal"
  const registerModal = document.getElementById('registerModal');   // id="registerModal"
  const modalRecuperar = document.getElementById('modalRecuperar'); // id="modalRecuperar"

  // Botones / controles
  const openLoginBtn = document.querySelector('.icon-user'); // tu ícono debe tener esta clase
  const closeLogin = document.getElementById('closeLogin');         // id="closeLogin"
  const closeRegister = document.getElementById('closeRegister');   // id="closeRegister"
  const openRegister = document.getElementById('openRegister');     // id="openRegister" (botón dentro del login)
  const btnOlvidar = document.getElementById('btnOlvidar');         // id="btnOlvidar" (enlace "¿Olvidaste?")
  const btnCerrarRecuperar = document.getElementById('cerrarRecuperar'); // id="cerrarRecuperar"

  // Forms
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');
  const formRecuperar = document.getElementById('formRecuperar');

  // Helper: show/hide
  function showModal(modal) {
    if (!modal) return;
    modal.style.display = (modal.classList.contains('modal')) ? 'flex' : 'flex'; // ambos usan flex
  }
  function hideModal(modal) {
    if (!modal) return;
    modal.style.display = 'none';
  }

  // Abrir login al hacer clic en el icono (si existe)
  if (openLoginBtn && loginModal) {
    openLoginBtn.addEventListener('click', (e) => {
      e.preventDefault();
      showModal(loginModal);
    });
  }

  // Cerrar login
  if (closeLogin && loginModal) {
    closeLogin.addEventListener('click', () => hideModal(loginModal));
  }

  // Cerrar registro
  if (closeRegister && registerModal) {
    closeRegister.addEventListener('click', () => hideModal(registerModal));
  }

  // Abrir registro desde login
  if (openRegister) {
    openRegister.addEventListener('click', (e) => {
      e.preventDefault();
      hideModal(loginModal);
      showModal(registerModal);
    });
  }

  // "Olvidaste tu contraseña?" - abrir modal recuperar
  if (btnOlvidar) {
    btnOlvidar.addEventListener('click', (e) => {
      e.preventDefault();
      hideModal(loginModal);
      showModal(modalRecuperar);
    });
  }

  // Cerrar modal recuperar
  if (btnCerrarRecuperar) {
    btnCerrarRecuperar.addEventListener('click', () => hideModal(modalRecuperar));
  }

  // Cerrar modales al hacer clic fuera del contenido
  window.addEventListener('click', (e) => {
    if (e.target === loginModal) hideModal(loginModal);
    if (e.target === registerModal) hideModal(registerModal);
    if (e.target === modalRecuperar) hideModal(modalRecuperar);
  });

  // Simular login -> PerfilUsuario.html
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = loginForm.querySelector('input[type="email"]')?.value.trim() || "";
      const password = loginForm.querySelector('input[type="password"]')?.value.trim() || "";
      if (email && password) {
        // puedes guardar algo en localStorage si quieres simular sesión
        // localStorage.setItem('usuario_simulado', email);
        window.location.href = "PerfilUsuario.html";
      } else {
        alert("Por favor, complete todos los campos.");
      }
    });
  }

  // Simular registro -> PerfilUsuario.html
  if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const username = registerForm.querySelector('input[type="text"]')?.value.trim() || "";
      const email = registerForm.querySelector('input[type="email"]')?.value.trim() || "";
      const pwFields = registerForm.querySelectorAll('input[type="password"]');
      const password = pwFields[0]?.value.trim() || "";
      const confirm = pwFields[1]?.value.trim() || "";
      const birth = registerForm.querySelector('input[type="date"]')?.value || "";
      if (username && email && password && confirm && birth) {
        if (password === confirm) {
          // localStorage.setItem('usuario_simulado', username);
          window.location.href = "PerfilUsuario.html";
        } else {
          alert("Las contraseñas no coinciden.");
        }
      } else {
        alert("Por favor, complete todos los campos.");
      }
    });
  }

  // Simular recuperación de contraseña -> volver al login
  if (formRecuperar) {
    formRecuperar.addEventListener('submit', (e) => {
      e.preventDefault();
      const correo = formRecuperar.querySelector('#correoRecuperar')?.value.trim() || "";
      const nueva = formRecuperar.querySelector('#nuevaContrasena')?.value.trim() || "";
      const confirma = formRecuperar.querySelector('#confirmarContrasena')?.value.trim() || "";
      if (!correo || !nueva || !confirma) {
        alert("Por favor, complete todos los campos.");
        return;
      }
      if (nueva !== confirma) {
        alert("Las contraseñas no coinciden.");
        return;
      }
      alert("Tu contraseña ha sido actualizada correctamente.");
      hideModal(modalRecuperar);
      showModal(loginModal);
    });
  }
});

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



