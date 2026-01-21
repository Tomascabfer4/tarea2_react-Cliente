import React from 'react'

export default function Actividad3(props) {
  return (
    <div>
        <h2>Nuevo Elemento</h2>
        <h3>{props.nombre}</h3>
        <h3>{props.edad}</h3>
    </div>
  )
}
