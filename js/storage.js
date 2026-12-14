const CLAVE_CARRITO = "carrito";

export const guardarCarrito = (carrito) => {
  localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));
};

export const obtenerCarrito = () => {
  const carritoGuardado = localStorage.getItem(CLAVE_CARRITO);
  return carritoGuardado ? JSON.parse(carritoGuardado) : [];
};

export const eliminarCarritoStorage = () => {
  localStorage.removeItem(CLAVE_CARRITO);
};