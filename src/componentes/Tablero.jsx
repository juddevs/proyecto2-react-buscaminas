import { useState } from "react";
import {
  crearTablero,
  revelarCasillas,
  ganarJuego,
  contadorMinas,
} from "../utils/logicaTablero";
import { useTemporizador } from "../utils/useTemporizador";

const textoNivelDificultad = {
  facil: "Fácil",
  medio: "Medio",
  dificil: "Difícil",
};

const Tablero = ({ filas, columnas, nivelDificultad, volverInicio }) => {
  const [tablero, setTablero] = useState(() =>
    crearTablero(filas, columnas, nivelDificultad),
  ); //crea un array de objetos, cada celda tiene 4 elementos (tieneMina, casillaRevelada, minasCerca y casillaConBandera)
  const [estadoJuego, setEstadoJuego] = useState("");

  const tiempoActual = useTemporizador(estadoJuego);

  const handleOnclickButton = (index) => {
    if (tablero[index].casillaConBandera) return;
    if (estadoJuego !== "") {
      return;
    } // se acabó el juego
    const nuevoTablero = revelarCasillas(tablero, filas, columnas, index);
    setTablero(nuevoTablero); //cambiamos el tablero mostrando las casillas clicadas y sin tienen 0 minas cerca, también las adyacentes. Para ello importamos la funcion revelarCasillas

    if (tablero[index].tieneMina === true) {
      //si la casilla tiene mina se acaba el juego y se muestra todo el tablero
      setEstadoJuego("Game Over");
      setTablero(
        tablero.map((celda) => {
          return { ...celda, casillaRevelada: true };
        }),
      );
    }
    const mensajeGanador = ganarJuego(
      nuevoTablero,
      tiempoActual.texto,
      tiempoActual.segundos,
    );
    if (tablero[index].tieneMina === false && ganarJuego(nuevoTablero)) {
      setEstadoJuego(mensajeGanador);

      const claveRecord = `record-${filas}x${columnas}-${nivelDificultad}`;

      if (
        localStorage.getItem(
          `record-${filas}x${columnas}-${nivelDificultad}`,
        ) === null ||
        Number(localStorage.getItem(claveRecord)) > tiempoActual.segundos
      ) {
        localStorage.setItem(
          claveRecord,
          JSON.stringify(tiempoActual.segundos),
        );
        const mensajeRecord = `${mensajeGanador}\nHas establecido nuevo récord de tiempo para este tamaño de tablero y este nivel`;
        setEstadoJuego(mensajeRecord);
      }
    }
  };

  const handleOncontextMenu = (e, index) => {
    e.preventDefault();
    if (estadoJuego !== "" || tablero[index].casillaRevelada === true) return;

    setTablero(
      tablero.map((celda, i) => {
        if (i === index) {
          return { ...celda, casillaConBandera: !celda.casillaConBandera };
        } else {
          return celda;
        }
      }),
    );
  };

  const handleOnclickButtonReiniciar = () => {
    setTablero(crearTablero(filas, columnas, nivelDificultad));
    setEstadoJuego("");
    tiempoActual.resetSegundos();
  };

  const handelOnclickCambiarConfiguracion = () => {
    volverInicio();
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-200 flex flex-col items-center gap-4">
      <p className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-sm font-semibold">
        Nivel {textoNivelDificultad[nivelDificultad]}
      </p>
      <div className="flex items-center justify-between w-full max-w-xs bg-slate-100 px-4 py-2 rounded-xl font-mono text-xl font-bold text-slate-800">
        <p>💣 {contadorMinas(tablero)}</p>
        <p className="text-3xl font-bold text-slate-800">
          {tiempoActual.reloj}
        </p>
      </div>

      <div className="flex gap-3">
        <button
          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
          onClick={handleOnclickButtonReiniciar}
        >
          Reiniciar
        </button>
        <button
          className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 text-sm font-semibold rounded-lg transition-colors cursor-pointer"
          onClick={handelOnclickCambiarConfiguracion}
        >
          Cambiar configuración
        </button>
      </div>

      <div
        className="grid gap-1 justify-center"
        style={{ gridTemplateColumns: `repeat(${columnas}, 40px)` }}
      >
        {tablero.map((celda, index) => (
          <button
            className={`w-full aspect-square rounded-md font-bold text-sm flex items-center justify-center transition-all select-none ${!celda.casillaRevelada ? "bg-slate-300 hover:bg-slate-400 border-b-2 border-r-2 border-slate-400 cursor-pointer" : celda.tieneMina ? "bg-red-200 border border-red-400" : "bg-slate-100 border border-slate-200 text-slate-800"}`}
            key={index}
            onClick={() => handleOnclickButton(index)}
            disabled={estadoJuego !== ""}
            onContextMenu={(e) => handleOncontextMenu(e, index)}
          >
            {celda.casillaRevelada === false
              ? celda.casillaConBandera === true
                ? "🚩"
                : ""
              : celda.tieneMina === true
                ? "💣"
                : celda.minasCerca}
          </button>
        ))}
      </div>
      {estadoJuego && (
        <p
          className={`whitespace-pre-line text-center font-semibold px-4 py-2 rounded-xl ${estadoJuego === "Game Over" ? "bg-red-100 text-red-700" : "bg-emerald-100 text-emerald-700"}`}
        >
          {estadoJuego}
        </p>
      )}
    </div>
  );
};

export default Tablero;
