document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('login-form');
  const msg = document.getElementById('login-msg');
  const email = document.getElementById('email');
  const password = document.getElementById('password');
  const enviar = form.querySelector('button[type="submit"]');

  const USUARIO_DEMO = { email: 'demo@underworld.com', pass: '1234' };

  function mostrarMensaje(texto, tipo) {
    msg.textContent = texto;
    msg.className = `login-msg ${tipo}`;
  }

  function marcarInvalido(input, invalido) {
    input.classList.toggle('invalid', invalido);
    if (invalido) {
      input.setAttribute('aria-invalid', 'true');
    } else {
      input.removeAttribute('aria-invalid');
    }
  }

  [email, password].forEach(input => {
    input.addEventListener('input', () => marcarInvalido(input, false));
  });

  document.querySelectorAll('[data-proveedor]').forEach(btn => {
    btn.addEventListener('click', () => {
      mostrarMensaje(`El acceso con ${btn.dataset.proveedor} no está disponible en la demo`, 'error');
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const valorEmail = email.value.trim();
    const valorPass = password.value.trim();

    const emailValido = email.checkValidity() && valorEmail !== '';
    marcarInvalido(email, !emailValido);
    marcarInvalido(password, valorPass === '');

    if (!emailValido) {
      mostrarMensaje('Introduce un correo válido', 'error');
      email.focus();
      return;
    }

    if (valorPass === '') {
      mostrarMensaje('Introduce tu contraseña', 'error');
      password.focus();
      return;
    }

    // Demo: usuario fijo. En un proyecto real esto se comprueba en el servidor.
    if (valorEmail === USUARIO_DEMO.email && valorPass === USUARIO_DEMO.pass) {
      try {
        localStorage.setItem('usuario', JSON.stringify({ email: valorEmail }));
      } catch {
        // Si el almacenamiento está bloqueado, se continúa igualmente
      }
      mostrarMensaje('Inicio de sesión correcto, redirigiendo...', 'ok');
      enviar.disabled = true;
      setTimeout(() => {
        window.location.href = 'index.html';
      }, 1000);
    } else {
      marcarInvalido(email, true);
      marcarInvalido(password, true);
      mostrarMensaje('Correo o contraseña incorrectos', 'error');
    }
  });
});
