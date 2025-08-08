const API_URL = "https://funval-backend.onrender.com";

document
  .getElementById("registro-form")
  .addEventListener("submit", async (e) => {
    e.preventDefault();

    const nombre_usuario = document
      .getElementById("nombre_usuario")
      .value.trim();
    const nombre_completo = document.getElementById("nombre").value.trim();
    const correo = document.getElementById("email").value.trim();
    const telefono = document.getElementById("telefono").value.trim();
    const contraseña = document.getElementById("password").value.trim();
    const rol = "comprador";

    try {
      const response = await fetch(`${API_URL}/registro-comprador`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre_usuario,
          nombre_completo,
          correo,
          telefono,
          contraseña,
          rol,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || "Error al registrarse");
      }

      alert("Cuenta creada con éxito. Ahora puedes iniciar sesión.");
      window.location.href = "login.html";
    } catch (error) {
      alert("Error al registrar: " + error.message);
    }
  });
