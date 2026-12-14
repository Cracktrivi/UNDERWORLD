
document.addEventListener('DOMContentLoaded', () => {

    const form = document.getElementById('login-form');
    const msg = document.getElementById('login-msg');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const datos = {
            email: document.getElementById('email').value.trim(),
            password: document.getElementById('password').value
        };

        try {
            const respuesta = await fetch('loginBE.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(datos)
            });

            const resultado = await respuesta.json();

            msg.textContent = resultado.mensaje;

            if (resultado.success) {
                msg.className = 'login-msg ok';

                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1000);

            } else {
                msg.className = 'login-msg error';
            }

        } catch (error) {
            msg.textContent = 'Error de conexión con el servidor';
            msg.className = 'login-msg error';
        }
    });

});
