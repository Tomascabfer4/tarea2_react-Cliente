import React from "react";
import Imagen from "./Imagen";
import Titulo from "./Titulo";
import Lista from "./Lista";
import "./TarjetaProducto.css";
import ButtonBuy from "./buttonBuy";

export default function TarjetaProducto() {
  const productos = [
    {
      producto: "Portátil Lenovo ThinkPad",
      imagen: "img/lenovo-thinkpad.png",
      caracteristicas: [
        {
          descripcion: "Portátil profesional con 16GB de RAM y SSD de 512GB",
          precio: 1200,
          fechaAdquisicion: "2023-09-15",
        },
      ],
    },
    {
      producto: "Smartphone Samsung Galaxy S23",
      imagen: "img/samsung-galaxy-23.png",
      caracteristicas: [
        {
          descripcion: "Teléfono móvil con pantalla AMOLED y cámara de 50MP",
          precio: 950,
          fechaAdquisicion: "2024-02-03",
        },
      ],
    },
  ];

  return (
    <>
      {productos.map((elemento, posicion) => (
        <div key={posicion} className={"tarjeta-producto"}>
          <Imagen imagen={elemento.imagen} estilo={"imagen-producto"} />
          <Titulo titulo={elemento.producto} estilo={"titulo-producto"} />
          <Lista
            caracteristicas={elemento.caracteristicas}
            estilo={"lista-caracteristicas"}
          />
          <ButtonBuy value={"Comprar"} />
        </div>
      ))}
    </>
  );
}
