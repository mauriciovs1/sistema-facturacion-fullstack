require("dotenv").config();

const express = require("express");
const cors = require("cors");

const conectarDB = require("./config/db");
const authRoutes = require("./routes/auth.routes");
const passwordRoutes = require("./routes/password.routes");

const app = express();

// Conectar a MongoDB
conectarDB();

// Middlewares
app.use(cors());
app.use(express.json());

// Ruta de prueba
app.get("/", (req, res) => {
    res.json({
        mensaje: "API de Facturación funcionando correctamente"
    });
});

// Rutas de autenticación
app.use("/api/auth", authRoutes);
app.use("/api/auth", passwordRoutes);

// Iniciar servidor
app.listen(process.env.PORT, () => {
    console.log(`🚀 Servidor corriendo en el puerto ${process.env.PORT}`);
});