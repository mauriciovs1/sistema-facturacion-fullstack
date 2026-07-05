const express = require("express");

const router = express.Router();

const {
    registrar,
    login,
    olvidePassword
} = require("../controllers/auth.controller");

const {
    enviarCodigo
} = require("../controllers/password.controller");

// Registrar usuario
router.post("/registro", registrar);

// Iniciar sesión
router.post("/login", login);

// Recuperar contraseña (versión actual)
router.post("/olvide-password", olvidePassword);

// Generar código de recuperación
router.post("/enviar-codigo", enviarCodigo);

module.exports = router;