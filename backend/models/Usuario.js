const mongoose = require("mongoose");

const usuarioSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: true
    },
    correo: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },

    // Código de recuperación
    codigoRecuperacion: {
        type: String,
        default: null
    },

    // Fecha de expiración del código
    expiraCodigo: {
        type: Date,
        default: null
    }

}, {
    timestamps: true
});

module.exports = mongoose.model("Usuario", usuarioSchema);