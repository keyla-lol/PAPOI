import "./style.css";

document.querySelector("#app").innerHTML = `
<div class="min-h-screen bg-black text-white p-6 font-sans">

  <h1 class="text-3xl font-black mb-6 text-neutral-100 border-b border-neutral-800 pb-2">
    Panel de Vendedor
  </h1>

  <h2 class="text-xl font-bold text-rose-900 mb-4">
    Agregar Producto
  </h2>

  <form
    id="product-form"
    class="bg-neutral-900 p-6 rounded-lg border border-neutral-800 flex flex-col gap-4 max-w-md"
  >

    <input
      required
      id="nombre"
      type="text"
      placeholder="Nombre del producto"
      class="bg-neutral-800 border border-neutral-700 text-white rounded p-2 focus:outline-none focus:border-rose-900"
    />

    <input
      required
      min="1"
      id="precio"
      type="number"
      placeholder="Precio"
      class="bg-neutral-800 border border-neutral-700 text-white rounded p-2 focus:outline-none focus:border-rose-900"
    />

    <input
      required
      min="1"
      id="cantidad"
      type="number"
      placeholder="Cantidad"
      class="bg-neutral-800 border border-neutral-700 text-white rounded p-2 focus:outline-none focus:border-rose-900"
    />

    <input
      required
      id="imagen"
      type="text"
      placeholder="URL de la imagen"
      class="bg-neutral-800 border border-neutral-700 text-white rounded p-2 focus:outline-none focus:border-rose-900"
    />

    <select
      id="estado"
      class="bg-neutral-800 border border-neutral-700 text-white rounded p-2 focus:border-rose-900"
    >
      <option value="disponible">
        Disponible
      </option>

      <option value="agotado">
        Agotado
      </option>
    </select>

    <button
      type="submit"
      class="bg-rose-900 hover:bg-rose-950 text-white font-bold py-2 rounded transition-colors"
    >
      Guardar Producto
    </button>

  </form>

  <h2 class="text-xl font-bold text-neutral-300 mt-8 mb-4">
    Mis Productos
  </h2>

  <div
    id="productos"
    class="grid grid-cols-1 md:grid-cols-2 gap-4"
  ></div>

</div>
`;

const URL = "http://localhost:3000/productos";

const form = document.getElementById("product-form");
const contenedorProductos = document.getElementById("productos");

async function cargarProductos() {
const respuesta = await fetch(URL);
const productos = await respuesta.json();

mostrarProductos(productos);
}

async function eliminarProducto(id) {
await fetch(`${URL}/${id}`, {
method: "DELETE",
});

cargarProductos();
}

window.eliminarProducto = eliminarProducto;

function mostrarProductos(productos) {
contenedorProductos.innerHTML = "";

productos.forEach((producto) => {
contenedorProductos.innerHTML += ` <div class="bg-neutral-900 p-4 rounded-lg border border-neutral-800">

    <img
      src="${producto.imagen}"
      alt="${producto.nombre}"
      class="w-full h-48 object-cover rounded mb-3"
    />

    <h3 class="text-lg font-bold mb-2">
      ${producto.nombre}
    </h3>

    <p>Precio: $${producto.precio}</p>

    <p>Cantidad: ${producto.cantidad}</p>

    <p class="${
      producto.estado === "disponible"
        ? "text-green-500 font-bold"
        : "text-red-500 font-bold"
    }">
      Estado: ${producto.estado}
    </p>

  <button
  onclick="eliminarProducto('${producto.id}')"
  class="mt-3 bg-red-700 hover:bg-red-800 text-white px-3 py-1 rounded"
  >
  Eliminar
  </button> 
`;


});
}

form.addEventListener("submit", async (event) => {
event.preventDefault();

const nombre = document.getElementById("nombre").value;
const precio = Number(document.getElementById("precio").value);
const cantidad = Number(document.getElementById("cantidad").value);
const imagen = document.getElementById("imagen").value.trim();
const estado = document.getElementById("estado").value;

if (precio <= 0) {
alert("El precio debe ser mayor que 0");
return;
}

if (cantidad <= 0) {
alert("La cantidad debe ser mayor que 0");
return;
}

const producto = {
nombre,
precio,
cantidad,
imagen,
estado,
};

await fetch(URL, {
method: "POST",
headers: {
"Content-Type": "application/json",
},
body: JSON.stringify(producto),
});

form.reset();

cargarProductos();
});

cargarProductos();
