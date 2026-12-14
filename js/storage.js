export const guardarCarrito = (carrito) => {
  localStorage.setItem(carrito, JSON.stringify(carrito));
};

export const obtenerCarrito = () => {
  return localStorage.getItem(JSON.parse(carrito) || []);
};

export const eliminarCarritoStorage = () => {
  localStorage.removeItem(carrito);
};