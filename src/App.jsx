import "./App.css";
import Actividad1 from "./componentes/Actividad1";
import Actividad2 from "./componentes/Actividad2";
import Actividad3 from "./componentes/Actividad3";
import Actividad4 from "./componentes/Actividad4";
import Actividad5 from "./componentes/Actividad5";
import Actividad6 from "./componentes/Actividad6/TarjetaProducto";
import Actividad7 from "./componentes/Actividad7";

function App() {
  const vectorEnteros = [1, 2, 3, 4, 5];
  const estilos = ["estilo1", "estilo2", "estilo3"];

  const personasVector = [
    ["Juan", 25],
    ["Maria", 30],
    ["Pedro", 35],
  ];

  const personasMap = new Map([
    ["Juan", 25],
    ["Maria", 30],
    ["Pedro", 35],
  ]);

  const personasJSON = [
    { nombre: "Juan", edad: 25 },
    { nombre: "Maria", edad: 30 },
    { nombre: "Pedro", edad: 35 },
  ];

  const personasConAltura = [
    {
      nombre: "Juan",
      edad: 25,
      altura: 175,
    },
    {
      nombre: "Maria",
      edad: 30,
      altura: 164,
    },
    {
      nombre: "Pedro",
      edad: 35,
      altura: 182,
    },
  ];

  return (
    <>
      <h1>Actividad 1</h1>
      {vectorEnteros.map((elemento, posicion) => (
        <Actividad1 key={posicion} valor={elemento} posicion={posicion} />
      ))}

      <h1>Actividad 2</h1>
      {estilos.map((elemento, posicion) => (
        <Actividad2 key={posicion} estilo={elemento} />
      ))}

      <h1>Actividad 3</h1>
      {personasVector.map((elemento, posicion) => (
        <Actividad3 key={posicion} nombre={elemento[0]} edad={elemento[1]} />
      ))}

      <h1>Actividad 4</h1>
      {[...personasMap].map((elemento, posicion) => (
        <Actividad4 key={posicion} nombre={elemento[0]} edad={elemento[1]} />
      ))}
      <h1>Actividad 5</h1>
      {personasJSON.map((elemento, posicion) => (
        <Actividad5
          key={posicion}
          nombre={elemento.nombre}
          edad={elemento.edad}
        />
      ))}
      <h1>Actividad 6</h1>
      <Actividad6 />
      <h1>Actividad 7</h1>
      {personasConAltura.map((elemento, posicion) =>
        elemento.edad >= 18 && elemento.altura >= 175 ? (
          <Actividad7
            key={posicion}
            nombre={elemento.nombre}
            edad={elemento.edad}
            altura={elemento.altura}
          />
        ) : null,
      )}
    </>
  );
}

export default App;
