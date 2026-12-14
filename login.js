
document.addEventListener('DOMContentLoaded', () => {

    const form = document.getElementById('login-form');
    const email = document.getElementById('email');
    const password = document.getElementById('password');
    const msg = document.getElementById('login-msg');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const emailValor = email.value.trim().toLowerCase();
        const passValor = password.value;

        let usuarios = JSON.parse(
            localStorage.getItem('usuarios') || '[]'
        );

        const usuario = usuarios.find(u =>
            u.email === emailValor &&
            u.password === passValor
        );

        if (usuario) {

            localStorage.setItem('usuario', JSON.stringify({
                nombre: usuario.nombre,
                email: usuario.email
            }));

            msg.textContent = 'Inicio de sesión correcto.';
            msg.className = 'login-msg ok';

            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1000);

        } else {

            msg.textContent = 'Correo o contraseña incorrectos.';
            msg.className = 'login-msg error';

        }
    });

});
