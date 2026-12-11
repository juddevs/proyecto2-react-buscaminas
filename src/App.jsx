import { useState } from "react";
import InicioJuego from "./componentes/InicioJuego";
import Tablero from "./componentes/Tablero";

function App() {
  const [configuracion, setConfiguracion] = useState(null);

  const iniciarJuego = (filas, columnas, nivelDificultad) => {
    setConfiguracion({
      filas: filas,
      columnas: columnas,
      nivelDificultad: nivelDificultad,
    });
  };

  const volverInicio = () => {
    setConfiguracion(null);
  };

  //Dentro de return les pasamos como props las funciones a los componentes correspondientes.
  return (
    <div className="min-h-screen bg-slate-100 py-8 px-4 flex flex-col items-center">
      <h1 className="text-4xl font-extrabold tracking-tight text-slate-800 mb-6">
        Buscaminas
      </h1>
      {configuracion === null ? (
        <InicioJuego iniciarJuego={iniciarJuego} />
      ) : (
        <Tablero
          volverInicio={volverInicio}
          filas={configuracion.filas}
          columnas={configuracion.columnas}
          nivelDificultad={configuracion.nivelDificultad}
        />
      )}
    </div>
  );
}

export default App;
