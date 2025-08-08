const API_URL = "https://funval-backend.onrender.com";

document.addEventListener("DOMContentLoaded", () => {
  cargarOfertas();
  actualizarNav();
});

async function cargarOfertas() {
  try {
    const res = await fetch(`${API_URL}/productos`);
    const productos = await res.json();

    const contenedor = document.getElementById("ofertas-container");

    // Mostrar primeros 3 productos como "ofertas"
    productos.slice(0, 6).forEach((producto) => {
      const card = document.createElement("div");
      card.className = "bg-white shadow p-4 rounded-lg";

      card.innerHTML = `
        <img 
          src="productos/${producto.id_producto}.png" 
          alt="${producto.nombre}" 
          class="w-full h-48 object-contain rounded mb-4"
          onerror="this.onerror=null;this.src='productos/default.png';"
        />
        <h4 class="font-semibold text-lg mb-2">${producto.nombre}</h4>
        <p class="text-gray-600 text-sm mb-2">${producto.descripcion}</p>
        <p class="text-green-600 font-bold text-xl">S/ ${producto.precio.toFixed(
          2
        )}</p>
        <a href="producto.html?id=${
          producto.id_producto
        }" class="inline-block mt-4 text-sm text-green-700 hover:underline">Ver más</a>
      `;

      contenedor.appendChild(card);
    });
  } catch (error) {
    console.error("Error al cargar productos:", error);
  }
}

function actualizarNav() {
  const token = localStorage.getItem("token");
  const navAuth = document.getElementById("nav-auth");

  if (token) {
    navAuth.removeAttribute("href");
    navAuth.textContent = "Cerrar sesión";
    navAuth.style.cursor = "pointer";

    navAuth.addEventListener("click", (e) => {
      e.preventDefault();
      localStorage.removeItem("token");
      window.location.href = "index.html";
    });
  } else {
    navAuth.href = "login.html";
    navAuth.textContent = "Iniciar sesión";
  }
}
