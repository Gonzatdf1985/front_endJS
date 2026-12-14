import { eliminarCarritoStorage, guardarCarrito, obtenerCarrito } from "./storage.js"
import { actualizarContador, mostrarMensaje } from "./ui.js";

export const agregarAlCarrito = (producto) => {
  const carrito = obtenerCarrito();
  carrito.push(producto);
  guardarCarrito(carrito);
  actualizarContador(carrito);
  mostrarMensaje('Agregado exitosamente al carrito ✔️');
}
export const eliminarProducto = (indice) => {
  const carrito = obtenerCarrito();
  carrito.splice(indice, 1);
  guardarCarrito(carrito);
  actualizarContador(carrito);
  mostrarMensaje('Se elimino producto Satisfactoriamente');

}
export const vaciarCarrito = () => {
  eliminarCarritoStorage();
  actualizarContador([]);
  mostrarMensaje('Carrito vaciado');
}