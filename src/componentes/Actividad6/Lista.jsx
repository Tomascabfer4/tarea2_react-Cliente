import React from "react";
import "./Lista.css";

export default function Lista(props) {
  return (
    <>
      {props.caracteristicas.map((elemento, posicion) => (
        <ul key={posicion} className={props.estilo}>
          <li>{elemento.descripcion}</li>
          <li>{elemento.precio}</li>
          <li>{elemento.fechaAdquisicion}</li>
        </ul>
      ))}
    </>
  );
}
