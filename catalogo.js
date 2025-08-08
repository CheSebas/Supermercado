const API_URL = "https://funval-backend.onrender.com";
let perfilUsuario = null;

document.addEventListener("DOMContentLoaded", async () => {
  await obtenerPerfil();
  cargarProductos();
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
    console.error("No se pudo obtener el perfil:", err);
  }
}

let productosOriginales = [];

async function cargarProductos() {
  try {
    const res = await fetch(`${API_URL}/productos`);
    const productos = await res.json();
    productosOriginales = productos;
    renderizarProductos(productos);

    cargarCategorias(productos);
  } catch (error) {
    console.error("Error al cargar productos:", error);
  }
}

function renderizarProductos(productos) {
  const contenedor = document.getElementById("productos-container");
  contenedor.innerHTML = ""; // Limpiar productos anteriores

  productos.forEach((producto) => {
    const card = document.createElement("div");
    card.className = "bg-white rounded-lg shadow-md p-4";

    card.innerHTML = `
      <img 
        src="productos/${producto.id_producto}.png" 
        alt="${producto.nombre}" 
        class="w-full h-48 object-contain rounded mb-4 bg-white"
        onerror="this.onerror=null;this.src='productos/default.png';"
      />
      <h3 class="text-xl font-semibold mb-2">${producto.nombre}</h3>
      <p class="text-sm text-gray-600 mb-1">${producto.descripcion}</p>
      <p class="text-green-700 font-bold text-lg mb-3">S/ ${producto.precio.toFixed(
        2
      )}</p>
      <div class="flex gap-2 flex-wrap">
        <a href="producto.html?id=${
          producto.id_producto
        }" class="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 text-sm">Ver más</a>

        ${
          perfilUsuario?.rol === "comprador"
            ? `<button onclick="agregarAlCarrito(${producto.id_producto})" class="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 text-sm">Agregar al carrito</button>`
            : ""
        }

        ${
          perfilUsuario?.rol === "admin"
            ? `
          <a href="editar-producto.html?id=${producto.id_producto}" class="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 text-sm">Editar</a>
          <button onclick="eliminarProducto(${producto.id_producto})" class="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 text-sm">Eliminar</button>
        `
            : ""
        }
      </div>
    `;

    contenedor.appendChild(card);
  });
}

function cargarCategorias(productos) {
  const select = document.getElementById("filtro-categoria");
  const categoriasUnicas = [
    ...new Set(productos.map((p) => p.categoria)),
  ].sort();

  categoriasUnicas.forEach((cat) => {
    const option = document.createElement("option");
    option.value = cat;
    option.textContent = cat;
    select.appendChild(option);
  });

  select.addEventListener("change", (e) => {
    const categoriaSeleccionada = e.target.value;
    if (!categoriaSeleccionada) {
      renderizarProductos(productosOriginales);
    } else {
      const filtrados = productosOriginales.filter(
        (p) => p.categoria === categoriaSeleccionada
      );
      renderizarProductos(filtrados);
    }
  });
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
  const confirmacion = confirm("¿Estás seguro de eliminar este producto?");
  if (!confirmacion) return;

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
      location.reload();
    } else {
      alert("No se pudo eliminar el producto");
    }
  } catch (error) {
    console.error("Error al eliminar producto:", error);
  }
}
