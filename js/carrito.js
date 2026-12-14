import { actualizarContador } from './ui.js';
import { obtenerCarrito } from './storage.js';
import { eliminarProducto, vaciarCarrito } from './funcionesCarrito.js';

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

  // si no hay productos en el carrito
  if (!carrito.length) {
    const mensaje = document.createElement('p');
    mensaje.classList.add('msj-vacio');
    mensaje.textContent = 'tu carrito esta vacio';
    contenedor.appendChild(mensaje);
    return;
  }
  // si hay productos en el carrito
  carrito.forEach((element, index) => {
    const article = document.createElement('article');
    article.classList.add('card');
    const titulo = document.createElement('h3');
    titulo.textContent = element.title;
    const image = document.createElement('img');
    image.src = element.thumbnail;
    const description = document.createElement('p');
    description.textContent = element.description;
    description.classList.add('description');
    const price = document.createElement('p');
    price.textContent = element.price;
    price.classList.add('price');
    const button = document.createElement('button');
    button.textContent = "Agregar Al Carrito";
    button.classList.add('btn')
    const btnEliminar = document.createElement('button');
    btnEliminar.classList.add('btn');
    btnEliminar.textContent = 'Eliminar producto';


    btnEliminar.addEventListener('click', () => {
      eliminarProducto(index);
      renderizarCarrito();
    });

    article.append(image, titulo, price, description, btnEliminar);
    contenedor.appendChild(article);

  });
  const btnVaciar = document.getElementById('button');
  btnVaciar.classList.add('btn');
  btn.textContent = 'Vaciar Carrito';
  btnVaciar.addEventListener('click', () => {
    vaciarCarrito();
    renderizarCarrito();
  });
  divAcciones.appendChild(btnVaciar);
};

document.addEventListener('DOMContentLoaded', () => {
  renderizarCarrito();
})
