import React from "react"
import ReactDOM from "react-dom/client"
import App from "./App.jsx"


let fondos = ["#0f0f14", "#1a1a2e", "#0d1b2a", "#1a0a0a", "#0a1a0a"]
let indice = 0

function mostrarSaludo (){
  let hora =new Date().getHours()
  let min =new Date().getMinutes()
  let minStr = min < 10 ? "0" + min : min
  let saludo =""
  if (hora<12) saludo= "Buenos dias "
  else if (hora <18 ) saludo ="Buenas tardes "
  else saludo="Buenas noches"
  document.getElementById("texto-respuesta").textContent = saludo
}

function cambiarFondo (){
  indice = indice < fondos.length-1 ? indice+1 : 0
  document.getElementById("seccion-js").style.backgroundColor = fondos[indice]
} 

function ocultarSeccion (){
  document.getElementById("Seccion-js").style.display="none"
}


ReactDOM.createRoot(document.getElementById('root')).render(
    <App 
      mostrarSaludo={mostrarSaludo}
      cambiarFondo={cambiarFondo}
      ocultarSeccion={ocultarSeccion}
      />
)
