import { useState, useEffect } from "react"

const horasMinutosSegundos=(segundosTotales)=>{
    let horas=Math.floor(segundosTotales/3600)
    let minutos=Math.floor((segundosTotales % 3600)/60)
    let segundos= Math.floor(segundosTotales % 60)
   
    return {"horas":horas, "minutos":minutos, "segundos":segundos}
}

const tiempo= (segundosTotales)=>{
    const tiempo =horasMinutosSegundos(segundosTotales)
    let horas = String(tiempo.horas).padStart(2, "0")
    let minutos = String(tiempo.minutos).padStart(2, "0")
    let segundos = String(tiempo.segundos).padStart(2, "0")

    return (`${horas}:${minutos}:${segundos}`)
}

const tiempoMensaje= (segundosTotales)=>{
    const tiempo =horasMinutosSegundos(segundosTotales)

    if (tiempo["horas"]===0 && tiempo["minutos"]===0){
        return (`${tiempo["segundos"]} segundos`)
    }
    if (tiempo["horas"]===0){
        return (`${tiempo["minutos"]} minutos y ${tiempo["segundos"]} segundos`)
    } else {
        return (`${tiempo["horas"]} horas, ${tiempo["minutos"]} minutos y ${tiempo["segundos"]} segundos`)
    }
}

const useTemporizador = (estadoJuego) => {
    const [segundos, setSegundos]=useState(0)

    useEffect(()=>{
        let id;
        if(estadoJuego===""){
            id = setInterval(
                ()=>{setSegundos((valorActual)=>valorActual+1)},1000
            )
        }
        return ()=> clearInterval(id)
    },[estadoJuego])

    const resetSegundos = ()=>{
        setSegundos(0)
    }

    return { reloj: tiempo(segundos), texto: tiempoMensaje(segundos), segundos:segundos, resetSegundos:resetSegundos }

}

export {tiempo, tiempoMensaje, useTemporizador}