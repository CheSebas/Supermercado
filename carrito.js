const API_URL = "https://funval-backend.onrender.com";

document.addEventListener("DOMContentLoaded", () => {
  mostrarCarrito();
});

async function mostrarCarrito() {
  const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  const contenedor = document.getElementById("carrito-contenedor");
  const totalSpan = document.getElementById("total-carrito");

  contenedor.innerHTML = "";
  let total = 0;

  for (const item of carrito) {
    try {
      const res = await fetch(`${API_URL}/productos/${item.id}`);
      const producto = await res.json();

      const subtotal = producto.precio * item.cantidad;
      total += subtotal;

      const card = document.createElement("div");
      card.className = "bg-white p-4 shadow rounded flex justify-between items-center";

      card.innerHTML = `
        <div>
          <h3 class="text-xl font-semibold">${producto.nombre}</h3>
          <p class="text-gray-600">Precio: S/ ${producto.precio.toFixed(2)}</p>
          <p class="text-gray-600">Cantidad: ${item.cantidad}</p>
          <p class="text-green-700 font-semibold">Subtotal: S/ ${subtotal.toFixed(2)}</p>
        </div>
        <button onclick="eliminarDelCarrito(${item.id})"
          class="bg-red-500 text-white px-3 py-2 rounded hover:bg-red-600 text-sm">
          Eliminar
        </button>
      `;

      contenedor.appendChild(card);
    } catch (error) {
      console.error("Error al cargar producto del carrito:", error);
    }
  }

  totalSpan.textContent = total.toFixed(2);
}

function eliminarDelCarrito(idProducto) {
  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  carrito = carrito.filter(item => item.id !== idProducto);
  localStorage.setItem("carrito", JSON.stringify(carrito));
  mostrarCarrito();
}
