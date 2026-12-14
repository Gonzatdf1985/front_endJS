import { actualizarContador } from './ui.js';
import { obtenerCarrito } from './storage.js';

const renderizarCarrito = () => {
  // leemos cantidad de elementos del carrito
  const carrito = obtenerCarrito();
  actualizarContador(carrito);
  // nodo donde se van agregar los productos
  const contenedor = document.getElementById('contenedor-carrito');
  // botones de acciones
  const divAcciones = document.getElementById('acciones-carrito');
  // estas linea limpian el carrito
  contenedor.innerHTML = "";
  divAcciones.innerHTML = "";
}
