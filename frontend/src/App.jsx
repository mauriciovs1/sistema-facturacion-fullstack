import { useState } from "react";
import Login from "./auth/login";
import Hero from "./components/Hero";

function App() {

  const [logueado, setLogueado] = useState(false);

if (!logueado) {
  return (
    <Login
      onLogin={() => {
        console.log("APP: logueado = true");
        setLogueado(true);
      }}
    />
  );
}

console.log("APP: mostrando HERO");

  return (
    <Hero
      onComenzar={() => {
        alert("¡Perfecto! Ya llegaste al Hero.");
      }}
    />
  );
}

export default App;