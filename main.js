fetch("https://funval-backend.onrender.com/login", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    nombre_usuario: "kevindandrew",
    contraseña: "123456789",
  }),
})
  .then((respuesta) => {
    return respuesta.json();
  })
  .then((data) => {
    console.log(data);
  });

// let token;

// fetch("https://funval-backend.onrender.com/login", {
//   method: "POST",
//   headers: {
//     "Content-Type": "application/json",
//   },
//   body: JSON.stringify({
//     nombre_usuario: "kevindahdrew",
//     contraseña: "123456789",
//   }),
// })
//   .then((respuesta) => {
//     return respuesta.json();
//   })

//   .then((data) => {
//     token = data.access_token;
//     console.log("Token recibido:", token);

//     fetch("https://funval-backend.onrender.com/usuarios/?skip=0&limit=6", {
//       method: "GET",
//       headers: {
//         Authorization: `Bearer ${token}`,
//         "Content-Type": "application/json",
//       },
//     });
//   })
//   .then((res) => res.json())
//   .then((usuarios) => {
//     console.log("Usuarios recibidos:", usuarios);
//   });
