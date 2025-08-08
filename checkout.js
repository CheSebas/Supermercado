const API_URL = "https://funval-backend.onrender.com";

document.addEventListener("DOMContentLoaded", () => {
  cargarResumen();
  document
    .getElementById("checkout-form")
    .addEventListener("submit", realizarCompra);
});

async function cargarResumen() {
  const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  const contenedor = document.getElementById("resumen-carrito");
  const totalSpan = document.getElementById("total-checkout");
  let total = 0;

  for (const item of carrito) {
    try {
      const res = await fetch(`${API_URL}/productos/${item.id}`);
      const producto = await res.json();

      const subtotal = producto.precio * item.cantidad;
      total += subtotal;

      const card = document.createElement("div");
      card.className = "bg-white p-4 shadow rounded";
      card.innerHTML = `
        <div class="flex justify-between items-center">
          <div>
            <h4 class="font-semibold text-lg">${producto.nombre}</h4>
            <p class="text-sm text-gray-600">Cantidad: ${item.cantidad}</p>
          </div>
          <p class="text-green-700 font-semibold">S/ ${subtotal.toFixed(2)}</p>
        </div>
      `;
      contenedor.appendChild(card);
    } catch (error) {
      console.error("Error al cargar producto:", error);
    }
  }

  totalSpan.textContent = total.toFixed(2);
}
async function realizarCompra(e) {
  e.preventDefault();

  const token = localStorage.getItem("token");
  if (!token) {
    alert("Debe iniciar sesión para completar la compra.");
    window.location.href = "login.html";
    return;
  }

  const direccion = document.getElementById("direccion").value.trim();
  const nota = document.getElementById("nota").value.trim();
  const carrito = JSON.parse(localStorage.getItem("carrito")) || [];

  if (!direccion) {
    alert("Debe ingresar una dirección de envío.");
    return;
  }

  if (carrito.length === 0) {
    alert("Tu carrito está vacío.");
    return;
  }

  const detalles = await Promise.all(
    carrito.map(async (item) => {
      try {
        const res = await fetch(`${API_URL}/productos/${item.id}`);
        const producto = await res.json();

        return {
          id_producto: item.id,
          cantidad: item.cantidad,
          precio_unitario: producto.precio,
        };
      } catch (error) {
        console.error("Error obteniendo precio:", error);
        return null;
      }
    })
  );

  if (detalles.includes(null)) {
    alert("Error obteniendo información de productos.");
    return;
  }

  const venta = {
    direccion,
    nota,
    detalles,
  };

  try {
    const res = await fetch(`${API_URL}/ventas`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(venta),
    });

    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.message || "Error al realizar la compra");
    }

    alert("Compra realizada con éxito.");
    localStorage.removeItem("carrito");
    window.location.href = "index.html";
  } catch (error) {
    console.error(error);
    alert("Ocurrió un error al procesar tu pedido: " + error.message);
  }
}
