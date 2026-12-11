//calcula datos del tablero

const calcularMinasCercanas =(casillasTablero, filas, columnas, index)=>{
    const fila = Math.floor(index/columnas)
    const col = index % columnas
    let contador=0
    
    for (let df=-1; df<=1; df++){
        for(let dc=-1; dc<=1; dc++){
            if(df===0 && dc===0) continue;
            const vecinaFila = fila+df
            const vecinaCol= col+dc
            if ((vecinaFila >= 0 && vecinaFila < filas) && (vecinaCol>=0 && vecinaCol < columnas)){
                const indiceVecina = vecinaFila*columnas + vecinaCol
                if (casillasTablero[indiceVecina].tieneMina===true){
                    contador+=1
                }
            }
        }
    }
    return contador
}

const crearTablero =(filas, columnas, nivelDificultad)=>{  
    const totalCasillas = filas*columnas
    const casillasTablero= Array.from({length: totalCasillas}, ()=> ({tieneMina:false, casillaRevelada:false, minasCerca:0, casillaConBandera:false}))
    let minasColocadas = 0;
    
    let totalMinas = 2
    if(nivelDificultad==="facil"){
        totalMinas= Math.max(2, Math.floor((filas*columnas*0.12)))
        }
    if(nivelDificultad==="medio"){
        totalMinas = Math.max(2, Math.floor((filas*columnas*0.15)))
        }
    if(nivelDificultad==="dificil"){
        totalMinas = Math.max(2, Math.floor((filas*columnas*0.20)))
        }
    

    while (minasColocadas < totalMinas){
        let index = Math.floor(Math.random()*totalCasillas)
        if (casillasTablero[index].tieneMina === false){
            casillasTablero[index].tieneMina=true
            minasColocadas+=1
        }
    }
    casillasTablero.forEach((celda, index)=>{
        if (!celda.tieneMina){
            celda.minasCerca = calcularMinasCercanas(casillasTablero, filas, columnas, index)
        }
    })
    return casillasTablero
}

const revelarCasillas=(tablero, filas, columnas, index)=>{
    const nuevoTablero = tablero.map((celda)=>({...celda})) //hago una copia del tablero original con sus casillas
    const casillasSinDestapar =[index] //lista de casillas pendientes sin destapar. Arranca con la casilla que pulsó el usuario
    
    while (casillasSinDestapar.length>0){
        const actual = casillasSinDestapar.shift() //borramos el índice de la casilla pulsado de la lista casillas sin Destapar y lo guardamos en la constante actual
        if (nuevoTablero[actual].casillaRevelada ===true){
            continue
        } else {nuevoTablero[actual].casillaRevelada=true}

        if (nuevoTablero[actual].minasCerca===0 && nuevoTablero[actual].tieneMina===false){
            const fila = Math.floor(actual/columnas)
            const col = actual % columnas
            for (let df=-1; df<=1; df++){
                for(let dc=-1; dc<=1; dc++){
                    if(df===0 && dc===0) continue;
                    const vecinaFila = fila+df
                    const vecinaCol= col+dc
                    if ((vecinaFila >= 0 && vecinaFila < filas) && (vecinaCol>=0 && vecinaCol < columnas)){
                        const indiceVecina = vecinaFila*columnas + vecinaCol
                        if (nuevoTablero[indiceVecina].casillaRevelada===false){
                            casillasSinDestapar.push(indiceVecina)
                        }
                        
                    }
                }
            }
        }
    }
    return nuevoTablero
}

const ganarJuego=(tablero, tiempoMensaje)=>{
    let contadorSinMinas=0
    let contadorReveladas=0
    for (const celda of tablero){
       if (!celda.tieneMina){
            contadorSinMinas+=1
        }
        if (celda.casillaRevelada){
            contadorReveladas+=1
        }
    }

    if(contadorReveladas===contadorSinMinas){
        const messageGanador=`¡Felicidades! ¡¡Has completado el juego en ${tiempoMensaje}!!`
        return messageGanador
    }
}

const contadorMinas =(tablero)=>{
    let numeroMinasTotales = (tablero.filter((celda)=> celda.tieneMina)).length
    let numeroCasillasConBandera = (tablero.filter((celda)=> celda.casillaConBandera)).length
    let  numeroMinas =  numeroMinasTotales- numeroCasillasConBandera
    return numeroMinas

}

export {crearTablero, revelarCasillas, ganarJuego, contadorMinas}