import { useState } from "react";
import axios from "axios";

function App() {

  // Estados
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");

  // Registrar usuario
  const registrar = async () => {

    try {

      const respuesta = await axios.post(
        "http://localhost:3000/registro",
        {
          usuario,
          password
        }
      );

      setMensaje(respuesta.data.mensaje);

    } catch (error) {

      setMensaje("Error al registrar");
    }
  };

  // Iniciar sesión
  const login = async () => {

    try {

      const respuesta = await axios.post(
        "http://localhost:3000/login",
        {
          usuario,
          password
        }
      );

      setMensaje(respuesta.data.mensaje);

    } catch (error) {

      setMensaje("Error en la autenticación");
    }
  };

  return (
    <div style={{ padding: "30px" }}>

      <h1>API SENA Login</h1>

      <input
        type="text"
        placeholder="Usuario"
        onChange={(e) => setUsuario(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Contraseña"
        onChange={(e) => setPassword(e.target.value)}
      />

      <br /><br />

      <button onClick={registrar}>
        Registrarse
      </button>

      <button onClick={login} style={{ marginLeft: "10px" }}>
        Iniciar sesión
      </button>

      <h2>{mensaje}</h2>

    </div>
  );
}

export default App;