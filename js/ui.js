export const actualizarContador = (carrito) => {
  const contador = document.getElementById("contador-carrito");
  if (!contador) return;

  let cantidad = contador.querySelector(".contador-cantidad");

  if (!cantidad) {
    cantidad = document.createElement("span");
    cantidad.classList.add("contador-cantidad");
    contador.appendChild(cantidad);
  }

  cantidad.textContent = carrito.length ? String(carrito.length) : "";
  cantidad.hidden = carrito.length === 0;
};
export const mostrarMensaje = (texto) => {
  alert(texto);
};