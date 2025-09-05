import React from 'react';
import FormRegister from '../components/FormRegister';

function Registro({ setLogueado, setMensaje, mensaje }) {
  return (
    <FormRegister setLogueado={setLogueado} setMensaje={setMensaje} mensaje={mensaje} />
  );
}

export default Registro;