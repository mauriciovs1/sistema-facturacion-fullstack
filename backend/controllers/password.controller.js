const Usuario = require("../models/Usuario");
const nodemailer = require("nodemailer");
const bcrypt = require("bcrypt");

// Configuración del correo
const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// Enviar código al correo
const enviarCodigo = async (req, res) => {

    try {

        const { correo } = req.body;

        const usuario = await Usuario.findOne({ correo });

        if (!usuario) {
            return res.status(404).json({
                mensaje: "No existe un usuario con ese correo."
            });
        }

        const codigo = Math.floor(
            100000 + Math.random() * 900000
        ).toString();

        usuario.codigoRecuperacion = codigo;
        usuario.expiraCodigo = new Date(
            Date.now() + 10 * 60 * 1000
        );

        await usuario.save();

        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: correo,
            subject: "Recuperación de contraseña",
            html: `
                <h2>Facturas Colombia</h2>
                <p>Tu código es:</p>
                <h1>${codigo}</h1>
                <p>Expira en 10 minutos.</p>
            `
        });

        res.json({
            mensaje: "Se ha enviado un código de verificación a tu correo."
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            mensaje: "Error al enviar el correo."
        });

    }

};

// Verificar código
const verificarCodigo = async (req, res) => {

    try {

        const { correo, codigo } = req.body;

        const usuario = await Usuario.findOne({ correo });

        if (!usuario) {
            return res.status(404).json({
                mensaje: "Usuario no encontrado."
            });
        }

        if (usuario.codigoRecuperacion !== codigo) {
            return res.status(400).json({
                mensaje: "Código incorrecto."
            });
        }

        if (new Date() > usuario.expiraCodigo) {
            return res.status(400).json({
                mensaje: "El código ha expirado."
            });
        }

        res.json({
            mensaje: "Código correcto."
        });

    } catch (error) {

        res.status(500).json({
            mensaje: error.message
        });

    }

};


// Cambiar contraseña
const cambiarPassword = async (req, res) => {

    try {

        const { correo, password } = req.body;

        const usuario = await Usuario.findOne({ correo });

        if (!usuario) {
            return res.status(404).json({
                mensaje: "Usuario no encontrado."
            });
        }

        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, salt);

        usuario.password = passwordHash;

        usuario.codigoRecuperacion = null;
        usuario.expiraCodigo = null;

        await usuario.save();

        res.json({
            mensaje: "Contraseña actualizada correctamente."
        });

    } catch (error) {

        res.status(500).json({
            mensaje: error.message
        });

    }

};

module.exports = {
    enviarCodigo,
    verificarCodigo,
    cambiarPassword
};