import { useState } from "react";

const InicioJuego = ({ iniciarJuego }) => {
  const [filas, setFilas] = useState("");
  const [columnas, setColumnas] = useState("");
  const [errFilas, setErrFilas] = useState("");
  const [errColumnas, setErrColumnas] = useState("");
  const [nivelDificultad, setNivelDificultad] = useState("medio");

  const handleOnchangeFilas = (e) => {
    setErrFilas("");
    setFilas(e.target.value);
  };

  const handleOnchangeColumnas = (e) => {
    setErrColumnas("");
    setColumnas(e.target.value);
  };

  const handleOnsubmitTablero = (e) => {
    e.preventDefault();
    let hayError = false;
    if (Number(filas) < 4 || Number(filas) > 20) {
      setErrFilas(
        "No has introducido un nº válido. Introduce un nº entre el 4 y el 20",
      );
      hayError = true;
    }
    if (Number(columnas) < 4 || Number(columnas) > 20) {
      setErrColumnas(
        "No has introducido un nº válido. Introduce un nº entre el 4 y el 20",
      );
      hayError = true;
    }
    if (hayError) return;

    iniciarJuego(Number(filas), Number(columnas), nivelDificultad);
  };

  const handleOnchangeInputDificultad = (e) => {
    setNivelDificultad(e.target.value);
    return nivelDificultad;
  };

  const handleOnwheelInput = (e) => {
    e.target.blur();
  };

  return (
    <div>
      <form
        onSubmit={handleOnsubmitTablero}
        className="max-w-md mx-auto mt-6 p-6 bg-white rounded-xl shadow-md border border-slate-200 flex flex-col gap-4 text-left"
      >
        <div className="flex flex-col gap-1">
          <label htmlFor="filas" className="text-sm font-medium text-slate-700">
            Introduce el nº de filas del tablero. Debe ser un número entre 4 y
            20:{" "}
          </label>
          <input
            onWheel={handleOnwheelInput}
            type="number"
            id="filas"
            value={filas}
            onChange={handleOnchangeFilas}
            className="px-3 py-2 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <p className="text-xs text-red-600 font-medium">{errFilas}</p>
        </div>

        <div className="flex flex-col gap-1">
          <label
            htmlFor="columnas"
            className="text-sm font-medium text-slate-700"
          >
            Introduce el nº de columnas del tablero. Debe ser un número entre 4
            y 20:
          </label>
          <input
            onWheel={handleOnwheelInput}
            type="number"
            id="columnas"
            value={columnas}
            onChange={handleOnchangeColumnas}
            className="px-3 py-2 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <p className="text-xs text-red-600 font-medium">{errColumnas}</p>
        </div>

        <div>
          <fieldset>
            <legend className="text-sm font-medium text-slate-700 mb-2">
              Selecciona el nivel de dificultad:{" "}
            </legend>

            <div className="flex gap-4">
              <div>
                <input
                  className="accent-indigo-600 cursor-pointer"
                  type="radio"
                  id="facil"
                  name="dificultad"
                  value="facil"
                  checked={nivelDificultad === "facil"}
                  onChange={handleOnchangeInputDificultad}
                />
                <label htmlFor="facil"> Fácil</label>
              </div>

              <div>
                <input
                  className="accent-indigo-600 cursor-pointer"
                  type="radio"
                  id="medio"
                  name="dificultad"
                  value="medio"
                  checked={nivelDificultad === "medio"}
                  onChange={handleOnchangeInputDificultad}
                />
                <label htmlFor="medio"> Medio</label>
              </div>

              <div>
                <input
                  className="accent-indigo-600 cursor-pointer"
                  type="radio"
                  id="dificil"
                  name="dificultad"
                  value="dificil"
                  checked={nivelDificultad === "dificil"}
                  onChange={handleOnchangeInputDificultad}
                />
                <label htmlFor="dificil"> Difícil</label>
              </div>
            </div>
          </fieldset>
        </div>
        <button
          type="submit"
          className="mt-2 py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg transition-colors cursor-pointer"
        >
          Generar tablero
        </button>
      </form>
      <div></div>
    </div>
  );
};

export default InicioJuego;
