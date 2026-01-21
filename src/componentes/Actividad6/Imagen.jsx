import React from "react";
import "./Imagen.css";

export default function Imagen(props) {
  return <img className={props.estilo} src={props.imagen} alt="" />;
}
