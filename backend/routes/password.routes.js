const express = require("express");

const router = express.Router();

const {
    enviarCodigo,
    verificarCodigo,
    cambiarPassword
} = require("../controllers/password.controller");

// Enviar código al correo
router.post("/enviar-codigo", enviarCodigo);

// Verificar código
router.post("/verificar-codigo", verificarCodigo);
// Cambiar contraseña
router.post("/cambiar-password", cambiarPassword);

module.exports = router;