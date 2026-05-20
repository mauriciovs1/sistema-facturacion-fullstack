// Pruebas de endpoints realizadas con éxito en Postman - Mauricio Valencia
// Importamos express
const express = require("express");

// Importamos cors
const cors = require("cors");

// Creamos aplicación
const app = express();

// Puerto
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Usuario temporal
let usuarioGuardado = {
  usuario: "",
  password: ""
};

// Ruta registro
app.post("/registro", (req, res) => {

  const { usuario, password } = req.body;

  usuarioGuardado.usuario = usuario;
  usuarioGuardado.password = password;

  res.json({
    mensaje: "Usuario registrado correctamente"
  });
});

// Ruta login
app.post("/login", (req, res) => {

  const { usuario, password } = req.body;

  if (
    usuario === usuarioGuardado.usuario &&
    password === usuarioGuardado.password
  ) {

    res.json({
      mensaje: "Autenticación satisfactoria"
    });

  } else {

    res.status(401).json({
      mensaje: "Error en la autenticación"
    });
  }
});

// Encender servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});