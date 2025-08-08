const API_URL = "https://funval-backend.onrender.com";
const token = localStorage.getItem("token");

let productoIdEditando = null;

// Proteger el acceso al dashboard
if (!token) {
  window.location.href = "/login.html";
}

// Cabeceras reutilizables con token
const headersAuth = {
  "Content-Type": "application/json",
  Authorization: `Bearer ${token}`,
};

// PRODUCTOS
document.addEventListener("DOMContentLoaded", () => {
  mostrarSeccion("productos");
  cargarProductos();

  document
    .getElementById("form-producto")
    .addEventListener("submit", guardarProducto);
});

function mostrarSeccion(id) {
  document
    .querySelectorAll("section")
    .forEach((sec) => sec.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");

  if (id === "productos") cargarProductos();
  if (id === "usuarios") cargarUsuarios();
  if (id === "ventas") cargarVentas();
}

function abrirModalProducto() {
  document.getElementById("modal-producto").classList.remove("hidden");
}

function cerrarModalProducto() {
  document.getElementById("modal-producto").classList.add("hidden");
  document.getElementById("form-producto").reset();
  productoIdEditando = null;
}

async function cargarProductos() {
  const contenedor = document.getElementById("lista-productos");
  contenedor.innerHTML = "";

  try {
    const res = await fetch(`${API_URL}/productos`);
    const productos = await res.json();

    productos.forEach((p) => {
      const card = document.createElement("div");
      card.className =
        "bg-white p-4 shadow rounded flex justify-between items-center";

      card.innerHTML = `
        <div>
          <h4 class="font-semibold">${p.nombre}</h4>
          <p>Descripción: ${p.descripcion}</p>
          <p>Precio: S/ ${p.precio}</p>
          <p>Stock: ${p.stock}</p>
          <p>Categoría: ${p.categoria}</p>
          <p>ID Producto: ${p.id_producto}</p>
        </div>
        <div class="space-x-2">
          <button onclick="editarProducto(${p.id_producto})" class="bg-blue-500 text-white px-3 py-1 rounded">Editar</button>
          <button onclick="eliminarProducto(${p.id_producto})" class="bg-red-500 text-white px-3 py-1 rounded">Eliminar</button>
        </div>
      `;
      contenedor.appendChild(card);
    });
  } catch (error) {
    console.error("Error cargando productos:", error);
  }
}

async function guardarProducto(e) {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value;
  const descripcion = document.getElementById("descripcion").value;
  const categoria = document.getElementById("categoria").value;
  const precio = parseFloat(document.getElementById("precio").value);
  const stock = parseInt(document.getElementById("stock").value);

  const payload = { nombre, descripcion, categoria, precio, stock };

  try {
    const url = productoIdEditando
      ? `${API_URL}/productos/${productoIdEditando}`
      : `${API_URL}/productos`;

    const method = productoIdEditando ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: headersAuth,
      body: JSON.stringify(payload),
    });

    if (!res.ok) throw new Error("Error al guardar");

    cerrarModalProducto();
    cargarProductos();
  } catch (error) {
    console.error("Error al guardar producto:", error);
  }
}

async function editarProducto(id) {
  try {
    const res = await fetch(`${API_URL}/productos/${id}`);
    const producto = await res.json();

    document.getElementById("nombre").value = producto.nombre;
    document.getElementById("descripcion").value = producto.descripcion;
    document.getElementById("categoria").value = producto.categoria;
    document.getElementById("precio").value = producto.precio;
    document.getElementById("stock").value = producto.stock;

    productoIdEditando = id;
    abrirModalProducto();
  } catch (error) {
    console.error("Error al cargar producto:", error);
  }
}

async function eliminarProducto(id) {
  if (!confirm("¿Estás seguro de eliminar este producto?")) return;

  try {
    const res = await fetch(`${API_URL}/productos/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!res.ok) throw new Error("Error al eliminar");

    cargarProductos();
  } catch (error) {
    console.error("Error al eliminar producto:", error);
  }
}

document.getElementById("logout-btn").addEventListener("click", () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  window.location.href = "/index.html";
});

// USUARIOS
let usuarioIdEditando = null;

// Abrir y cerrar modal de usuarios
function abrirModalUsuario() {
  document.getElementById("modal-usuario").classList.remove("hidden");
}
function cerrarModalUsuario() {
  document.getElementById("modal-usuario").classList.add("hidden");
  document.getElementById("form-usuario").reset();
  usuarioIdEditando = null;
}

// Cargar usuarios
async function cargarUsuarios() {
  const contenedor = document.getElementById("lista-usuarios");
  contenedor.innerHTML = "";

  try {
    const res = await fetch(`${API_URL}/usuarios`, { headers: headersAuth });
    const usuarios = await res.json();

    usuarios.forEach((u) => {
      const card = document.createElement("div");
      card.className =
        "bg-white p-4 shadow rounded flex justify-between items-center";
      card.innerHTML = `
        <div>
          <h4 class="font-semibold">${u.nombre_completo} (${
        u.nombre_usuario
      })</h4>
          <p>Correo: ${u.correo}</p>
          <p>Teléfono: ${u.telefono}</p>
          <p>Rol: ${u.rol}</p>
          <p>Registrado: ${new Date(u.fecha_registro).toLocaleDateString()}</p>
          <p>ID Usuario: ${u.id_usuario}</p>
        </div>
        <div class="space-x-2">
          <button onclick="editarUsuario(${
            u.id_usuario
          })" class="bg-blue-500 text-white px-3 py-1 rounded">Editar</button>
          <button onclick="eliminarUsuario(${
            u.id_usuario
          })" class="bg-red-500 text-white px-3 py-1 rounded">Eliminar</button>
        </div>
      `;
      contenedor.appendChild(card);
    });
  } catch (error) {
    console.error("Error cargando usuarios:", error);
  }
}

// Guardar usuario (crear/editar)
async function guardarUsuario(e) {
  e.preventDefault();

  const nombre_usuario = document.getElementById("nombre_usuario").value;
  const nombre_completo = document.getElementById("nombre_completo").value;
  const correo = document.getElementById("correo").value;
  const telefono = document.getElementById("telefono").value;
  const rol = document.getElementById("rol").value;

  const payload = { nombre_usuario, nombre_completo, correo, telefono, rol };

  try {
    const url = usuarioIdEditando
      ? `${API_URL}/usuarios/${usuarioIdEditando}`
      : `${API_URL}/usuarios`;

    const method = usuarioIdEditando ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: headersAuth,
      body: JSON.stringify(payload),
    });

    if (!res.ok) throw new Error("Error al guardar usuario");

    cerrarModalUsuario();
    cargarUsuarios();
  } catch (error) {
    console.error("Error al guardar usuario:", error);
  }
}

// Editar usuario
async function editarUsuario(id) {
  try {
    const res = await fetch(`${API_URL}/usuarios/${id}`, {
      headers: headersAuth,
    });
    const usuario = await res.json();

    document.getElementById("nombre_usuario").value = usuario.nombre_usuario;
    document.getElementById("nombre_completo").value = usuario.nombre_completo;
    document.getElementById("correo").value = usuario.correo;
    document.getElementById("telefono").value = usuario.telefono;
    document.getElementById("rol").value = usuario.rol;

    usuarioIdEditando = id;
    abrirModalUsuario();
  } catch (error) {
    console.error("Error al cargar usuario:", error);
  }
}

// Eliminar usuario
async function eliminarUsuario(id) {
  if (!confirm("¿Estás seguro de eliminar este usuario?")) return;

  try {
    const res = await fetch(`${API_URL}/usuarios/${id}`, {
      method: "DELETE",
      headers: headersAuth,
    });

    if (!res.ok) throw new Error("Error al eliminar usuario");

    cargarUsuarios();
  } catch (error) {
    console.error("Error al eliminar usuario:", error);
  }
}

// Evento submit para el formulario de usuario
document
  .getElementById("form-usuario")
  .addEventListener("submit", guardarUsuario);

// VENTAS
// Cargar ventas
async function cargarVentas() {
  const contenedor = document.getElementById("lista-ventas");
  contenedor.innerHTML = "";

  try {
    const res = await fetch(`${API_URL}/ventas`, { headers: headersAuth });
    const ventas = await res.json();

    ventas.forEach((v) => {
      // Generar HTML para los detalles de la venta
      const detallesHTML = v.detalles
        .map(
          (d) => `
        <li class="ml-4">
          <strong>ID Producto:</strong> ${d.id_producto} |
          <strong>Cantidad:</strong> ${d.cantidad} |
          <strong>Precio Unitario:</strong> S/ ${d.precio_unitario} |
          <strong>Subtotal:</strong> S/ ${d.subtotal}
        </li>
      `
        )
        .join("");

      // Card de venta
      const card = document.createElement("div");
      card.className = "bg-white p-4 shadow rounded";

      card.innerHTML = `
        <h4 class="font-semibold">Venta #${v.id_venta}</h4>
        <p><strong>ID Usuario:</strong> ${v.id_usuario}</p>
        <p><strong>Fecha:</strong> ${new Date(
          v.fecha_venta
        ).toLocaleString()}</p>
        <p><strong>Total:</strong> S/ ${v.total}</p>
        <details class="mt-2">
          <summary class="cursor-pointer text-blue-600">Ver detalles</summary>
          <ul class="list-disc">
            ${detallesHTML}
          </ul>
        </details>
      `;
      contenedor.appendChild(card);
    });
  } catch (error) {
    console.error("Error cargando ventas:", error);
  }
}
