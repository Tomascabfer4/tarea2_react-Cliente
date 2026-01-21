import React from "react";
import "./Titulo.css";

export default function Titulo(props) {
  return <h3 className={props.estilo}>{props.titulo}</h3>;
}
