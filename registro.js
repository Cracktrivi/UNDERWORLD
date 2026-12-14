
document.addEventListener('DOMContentLoaded', () => {

    const form = document.getElementById('registro-form');
    const msg = document.getElementById('registro-msg');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const datos = {
            nombre: document.getElementById('nombre').value.trim(),
            email: document.getElementById('email').value.trim(),
            password: document.getElementById('password').value
        };

        const confirmar = document.getElementById('confirm-password').value;

        if (datos.password !== confirmar) {
            msg.textContent = 'Las contraseñas no coinciden';
            return;
        }

        try {
            const respuesta = await fetch('registroBE.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(datos)
            });

            const resultado = await respuesta.json();

            msg.textContent = resultado.mensaje;

            if (resultado.success) {
                msg.className = 'form-msg ok';
                form.reset();
            } else {
                msg.className = 'form-msg error';
            }

        } catch (error) {
            msg.textContent = 'Error de conexión con el servidor';
            msg.className = 'form-msg error';
        }
    });

});
