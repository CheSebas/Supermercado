const API_URL = "https://funval-backend.onrender.com";

document.getElementById("login-form").addEventListener("submit", async (e) => {
  e.preventDefault();

  const nombre_usuario = document.getElementById("nombre_usuario").value.trim();
  const contraseña = document.getElementById("contraseña").value.trim();

  try {
    const response = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre_usuario, contraseña }),
    });

    if (!response.ok) throw new Error("Credenciales inválidas");

    const data = await response.json();
    localStorage.setItem("token", data.access_token);

    // Obtener el perfil del usuario para saber el rol
    const perfilRes = await fetch(`${API_URL}/usuarios/me/perfil`, {
      headers: { Authorization: `Bearer ${data.access_token}` },
    });
    const perfil = await perfilRes.json();

    if (perfil.rol === "administrador") {
      window.location.href = "dashboard.html"; // Página exclusiva para administradores
    } else {
      window.location.href = "index.html";
    }
  } catch (error) {
    alert("Error al iniciar sesión: " + error.message);
  }
});
