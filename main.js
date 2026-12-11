document.addEventListener('DOMContentLoaded', () => {
  const contenedor = document.querySelector('.productos');
  const toast = document.getElementById('toast-carrito');
  let temporizador;

  function leerCarrito() {
    try {
      const datos = JSON.parse(localStorage.getItem('carrito'));
      return Array.isArray(datos) ? datos : [];
    } catch {
      return [];
    }
  }

  function guardarCarrito(carrito) {
    try {
      localStorage.setItem('carrito', JSON.stringify(carrito));
      return true;
    } catch {
      return false;
    }
  }

  function mostrarToast(mensaje) {
    toast.textContent = mensaje;
    toast.style.display = 'block';
    clearTimeout(temporizador);
    temporizador = setTimeout(() => {
      toast.style.display = 'none';
    }, 2000);
  }

  contenedor.addEventListener('click', (e) => {
    const boton = e.target.closest('.comprar');
    if (!boton) return;

    const { id, nombre, precio } = boton.closest('.producto').dataset;
    const precioNum = parseFloat(precio);

    if (!id || !nombre || Number.isNaN(precioNum)) return;

    const carrito = leerCarrito();
    const existente = carrito.find(item => item.id === id);

    if (existente) {
      existente.cantidad += 1;
    } else {
      carrito.push({ id, nombre, precio: precioNum, cantidad: 1 });
    }

    if (guardarCarrito(carrito)) {
      mostrarToast(`${nombre} añadido al carrito`);
    } else {
      mostrarToast('No se pudo guardar el carrito');
    }
  });
});
