const Usuario = require("../models/Usuario");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const enviarCorreo = require("../utils/email");

// Registrar usuario
const registrar = async (req, res) => {

    try {

        const { nombre, correo, password } = req.body;

        const existe = await Usuario.findOne({ correo });

        if (existe) {
            return res.status(400).json({
                mensaje: "El correo ya está registrado"
            });
        }

        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, salt);

        const usuario = new Usuario({
            nombre,
            correo,
            password: passwordHash
        });

        await usuario.save();

        res.status(201).json({
            mensaje: "Usuario registrado correctamente"
        });

    } catch (error) {

        res.status(500).json({
            mensaje: error.message
        });

    }

};

// Iniciar sesión
const login = async (req, res) => {

    try {

        const { correo, password } = req.body;

        console.log("=== Intentando iniciar sesión ===");
        console.log("Correo:", correo);

        const usuario = await Usuario.findOne({ correo });

        if (!usuario) {

            console.log("❌ No existe el correo:", correo);

            return res.status(401).json({
                mensaje: "Correo incorrecto"
            });

        }

        const coincide = await bcrypt.compare(password, usuario.password);

        if (!coincide) {

            console.log("❌ Contraseña incorrecta para:", correo);

            return res.status(401).json({
                mensaje: "Contraseña incorrecta"
            });

        }

        const token = jwt.sign(
            {
                id: usuario._id
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "8h"
            }
        );

        console.log("✅ Login correcto:", correo);

        res.json({
            mensaje: "Inicio de sesión exitoso",
            token,
            usuario: {
                id: usuario._id,
                nombre: usuario.nombre,
                correo: usuario.correo
            }
        });

    } catch (error) {

        console.log("❌ Error en login:", error);

        res.status(500).json({
            mensaje: error.message
        });

    }

};

// Recuperar contraseña
const olvidePassword = async (req, res) => {

    try {

        const { correo } = req.body;

        const usuario = await Usuario.findOne({ correo });

        if (!usuario) {

            return res.status(404).json({
                mensaje: "No existe un usuario con ese correo."
            });

        }

        res.json({
            mensaje: "Usuario encontrado. El siguiente paso será enviar el correo."
        });

    } catch (error) {

        res.status(500).json({
            mensaje: error.message
        });

    }

};

module.exports = {
    registrar,
    login,
    olvidePassword
};