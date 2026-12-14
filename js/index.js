import { agregarAlCarrito } from "./funcionesCarrito.js";
import { obtenerCarrito } from "./storage.js";
import { actualizarContador, mostrarMensaje } from "./ui.js";

console.log('Mensaje desde index.js');

const renderizarProductos = () => {
  const contenedor = document.getElementById('card-container');
  fetch('https://dummyjson.com/products/category/mens-shirts')
    .then(response => response.json())
    .then(data => {
      data.products.forEach(element => {
        const article = document.createElement('article');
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
        article.append(image, titulo, price, description, button);
        article.classList.add('card');
        contenedor.appendChild(article);
        button.addEventListener('click', () => agregarAlCarrito(element))
      });

    })
    .catch(error => console.log(error));

};

document.addEventListener('DOMContentLoaded',()=>{
  renderizarProductos();
  const carrito = obtenerCarrito();
  actualizarContador(carrito);
})
