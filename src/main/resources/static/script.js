const productos = [
  {
    id: 1,
    categoria: "Celulares",
    descripcion: "Teléfono Samsung Galaxy A15",
    imagen: "samsung_a15.jpg",
    nombre: "Samsung Galaxy A15",
    precio: 1899,
    stock: 10
  },
  {
    id: 2,
    categoria: "Audífonos",
    descripcion: "Audífonos inalámbricos Bluetooth",
    imagen: "audifonos_bt.jpg",
    nombre: "Audífonos Bluetooth",
    precio: 299,
    stock: 25
  },
  {
    id: 3,
    categoria: "Memorias USB",
    descripcion: "Memoria USB Kingston 32GB",
    imagen: "usb_kingston.jpg",
    nombre: "USB Kingston 32GB",
    precio: 85,
    stock: 50
  },
  {
    id: 4,
    categoria: "Cargadores",
    descripcion: "Cargador rápido universal para celular",
    imagen: "cargador_universal.jpg",
    nombre: "Cargador Universal",
    precio: 120,
    stock: 30
  }
];

let carrito = [];

const contenedor = document.getElementById('productos-container');

productos.forEach(prod => {
  const card = document.createElement('div');
  card.classList.add('card');
  card.innerHTML = `
    <img src="/img/${prod.imagen}" alt="${prod.nombre}" class="img-producto">
    <h3>${prod.nombre}</h3>
    <p>${prod.descripcion}</p>
    <p>Precio: Q${prod.precio.toFixed(2)}</p>
    <p>Stock: ${prod.stock} unidades</p>
    <button onclick="agregarAlCarrito(${prod.id})">Agregar al Carrito</button>
  `;
  contenedor.appendChild(card);
});

function agregarAlCarrito(id) {
  const producto = productos.find(p => p.id === id);
  const item = carrito.find(p => p.id === id);

  if (item) {
    item.cantidad++;
  } else {
    carrito.push({ ...producto, cantidad: 1 });
  }

  actualizarCarrito();
}

const listaCarrito = document.getElementById('listaCarrito');
const totalCarrito = document.getElementById('total');
const contador = document.getElementById('contador');

function actualizarCarrito() {
  listaCarrito.innerHTML = "";
  let total = 0;

  carrito.forEach(item => {
    const li = document.createElement('li');
    li.innerHTML = `
      ${item.nombre} (x${item.cantidad})
      <span>Q${(item.precio * item.cantidad).toFixed(2)}</span>
      <button onclick="eliminarDelCarrito(${item.id})">❌</button>
    `;
    listaCarrito.appendChild(li);
    total += item.precio * item.cantidad;
  });

  totalCarrito.textContent = `Total: Q${total.toFixed(2)}`;
  contador.textContent = carrito.length;
}

function eliminarDelCarrito(id) {
  carrito = carrito.filter(p => p.id !== id);
  actualizarCarrito();
}

const carritoPanel = document.getElementById('carrito');
const btnCarrito = document.getElementById('btnCarrito');
const btnCerrar = document.getElementById('cerrarCarrito');
const btnVaciar = document.getElementById('vaciarCarrito');

btnCarrito.addEventListener('click', () => carritoPanel.classList.add('abierto'));
btnCerrar.addEventListener('click', () => carritoPanel.classList.remove('abierto'));
btnVaciar.addEventListener('click', () => {
  carrito = [];
  actualizarCarrito();
});