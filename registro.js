document.addEventListener('DOMContentLoaded', () => {

    const form = document.getElementById('registro-form');
    const nombre = document.getElementById('nombre');
    const email = document.getElementById('email');
    const password = document.getElementById('password');
    const confirmar = document.getElementById('confirm-password');
    const msg = document.getElementById('registro-msg');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const nombreValor = nombre.value.trim();
        const emailValor = email.value.trim().toLowerCase();
        const passValor = password.value;

        if (nombreValor.length < 3) {
            mostrar('El nombre debe tener 3 caracteres mínimo.', 'error');
            return;
        }

        if (!email.checkValidity()) {
            mostrar('Introduce un correo válido.', 'error');
            return;
        }

        if (passValor.length < 6) {
            mostrar('La contraseña debe tener 6 caracteres mínimo.', 'error');
            return;
        }

        if (passValor !== confirmar.value) {
            mostrar('Las contraseñas no coinciden.', 'error');
            return;
        }

        let usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');

        if (usuarios.some(u => u.email === emailValor)) {
            mostrar('Este correo ya está registrado.', 'error');
            return;
        }

        usuarios.push({
            nombre: nombreValor,
            email: emailValor,
            password: passValor
        });

        localStorage.setItem('usuarios', JSON.stringify(usuarios));

        mostrar('¡Cuenta creada correctamente!', 'ok');

        form.reset();
    });

    function mostrar(texto, tipo) {
        msg.textContent = texto;
        msg.className = 'form-msg ' + tipo;
    }
});