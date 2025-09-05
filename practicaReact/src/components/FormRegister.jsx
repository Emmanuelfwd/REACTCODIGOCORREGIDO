import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function FormRegister({ setLogueado, setMensaje, mensaje }) {
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const registrar = (e) => {
    if (nombre && apellido && password) {
    setMensaje("Ingreso Correcto");
    setLogueado(true);

    setTimeout(() => {
      navigate('/Home');
    }, 1500); // 1.5 segundos de delay
  } else {
    setMensaje("Por favor complete todos los campos");
  }
};

  return (
    <div>
      {mensaje && <p>{mensaje}</p>}
      <div>
        <label htmlFor="nombre">Nombre</label>
        <input
          type="text"
          id="nombre"
          placeholder="Digite su Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
        <br />
        <label htmlFor="apellido">Apellido</label>
        <input
          type="text"
          id="apellido"
          placeholder="Digite su apellido"
          value={apellido}
          onChange={(e) => setApellido(e.target.value)}
        />
        <br />
        <label htmlFor="password">Contraseña</label>
        <input
          type="password"
          id="password"
          placeholder="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      <br />
      <button onClick={registrar}>Registrar</button>
      <br />
      {/* <p>Ir a <Link to="/Home">Home</Link></p>
      <h1>{nombre}</h1> */}
    </div>
  );
}

export default FormRegister;