const API_URL = "https://funval-backend.onrender.com";

const params = new URLSearchParams(window.location.search);
const id = params.get("id");
let perfilUsuario = null;

document.addEventListener("DOMContentLoaded", async () => {
  await obtenerPerfil();
  if (id) {
    cargarProducto(id);
  } else {
    mostrarError("ID de producto no válido.");
  }
});

async function obtenerPerfil() {
  const token = localStorage.getItem("token");
  if (!token) return;

  try {
    const res = await fetch(`${API_URL}/usuarios/me/perfil`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (res.ok) perfilUsuario = await res.json();
  } catch (err) {
    console.error("Error al obtener perfil:", err);
  }
}

async function cargarProducto(id_producto) {
  try {
    const res = await fetch(`${API_URL}/productos/${id_producto}`);
    if (!res.ok) throw new Error("Producto no encontrado");

    const producto = await res.json();
    mostrarProducto(producto);
  } catch (error) {
    mostrarError(error.message);
  }
}

function mostrarProducto(producto) {
  const contenedor = document.getElementById("producto-detalles");

  contenedor.innerHTML = `
    <img 
      src="productos/${producto.id_producto}.png" 
      alt="${producto.nombre}" 
      class="w-full max-w-md h-64 object-contain rounded mb-6 bg-white mx-auto"
      onerror="this.onerror=null;this.src='productos/default.png';"
    />

    <h2 class="text-2xl font-bold mb-4 text-center">${producto.nombre}</h2>
    <p class="mb-2 text-gray-600 text-center">${producto.descripcion}</p>
    <p class="text-lg text-green-700 font-semibold mb-2 text-center">Precio: S/ ${producto.precio.toFixed(
      2
    )}</p>
    <p class="text-sm text-gray-500 mb-4 text-center">Stock: ${
      producto.stock
    }</p>

    <div class="flex gap-4 mt-6 justify-center flex-wrap">
      ${
        perfilUsuario?.rol === "comprador"
          ? `<button onclick="agregarAlCarrito(${producto.id_producto})"
              class="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600">
              Agregar al carrito
            </button>`
          : ""
      }

      ${
        perfilUsuario?.rol === "admin"
          ? `
            <a href="editar-producto.html?id=${producto.id_producto}"
              class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
              Editar
            </a>
            <button onclick="eliminarProducto(${producto.id_producto})"
              class="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">
              Eliminar
            </button>`
          : ""
      }
    </div>
  `;
}

function mostrarError(mensaje) {
  const contenedor = document.getElementById("producto-detalles");
  contenedor.innerHTML = `
    <p class="text-red-600 font-semibold">${mensaje}</p>
  `;
}

function agregarAlCarrito(id_producto) {
  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  const existente = carrito.find((item) => item.id === id_producto);
  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.push({ id: id_producto, cantidad: 1 });
  }
  localStorage.setItem("carrito", JSON.stringify(carrito));
  alert("Producto agregado al carrito");
}

async function eliminarProducto(id_producto) {
  const confirmar = confirm("¿Estás seguro de eliminar este producto?");
  if (!confirmar) return;

  try {
    const token = localStorage.getItem("token");
    const res = await fetch(`${API_URL}/productos/${id_producto}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (res.ok) {
      alert("Producto eliminado correctamente");
      window.location.href = "catalogo.html";
    } else {
      alert("Error al eliminar producto");
    }
  } catch (error) {
    console.error("Error:", error);
  }
}
