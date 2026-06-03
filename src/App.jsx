import { useState, useEffect } from "react"
import "./index.css"
import "./App.css"

//Funcion navbar
function Navbar(){
  return (
    <nav classname="navbar">
      <div className="navbar-logo">Techblog</div>
      <div ClassName="navbar-links">
        <a href="#inicio"> Inicio</a>
        <a href="#temas"> Temas</a>
        <a href="#contacto"> Contacto</a>
      </div>
    </nav>
  )
}

//funcion hero
function Hero(){
  const [clicks, setClicks] = useState(0)
  let mensajes = [
    "Bienvenido a Techblog",
    "Hay mucho contenido por ver",
    "Listo para aprender a programar",
    "Sigue explorando"
  ]
  let mensaje = mensajes[clicks] || mensajes[mensajes.length - 1]
  return(
    <section id="inicio" className="hero">
      <h2>
        Aprende a programar 
        <br />
        <span>desde cero</span>
      </h2>
      <p ClassName="hero-sub">
        "Tutoriales claros y proyectos reales para estudiantes"
      </p>
      <button className="btn-primario" onClick={function(){ setClicks(clicks + 1)}}>
        Ver contenido
      </button>
      {clicks>0 && <p className="mensaje-hero">{mensaje}</p>}
    </section>
  )
}

function Tarjeta({ icono, titulo, descripcion, nivel }) {
  const [activa, setActiva] = useState(false)

  return (
    <div className={activa ? "tarjeta activa" : "tarjeta"} onClick={function() { setActiva(!activa) }}>
      <span className="tarjeta-icono">{icono}</span>
      <h3>{titulo}</h3>
      <p>{descripcion}</p>
      <p className="tarjeta-nivel">Nivel: {nivel}</p>
      {activa && <p className="tarjeta-seleccionado">✓ Agregado a mi lista</p>}
    </div>
  )
}
//Funcion Secciontemas 
function SeccionTemas(){
  let temas =[
    {titulo: "HTML & CSS",           descripcion: "La base de toda pagina web. " , nivel:"Principiante" },
    {titulo: "Javascript",           descripcion: "El lenguaje interactivo de la web " , nivel:"Principiante" },
    {titulo: "React",           descripcion: "Interfaces con componentes reutilizables " , nivel:"Principiante" },
    {titulo: "Bases de datos",           descripcion: "Guarada y consulta datos con SQL " , nivel:"Principiante" },
  ]
  return (
     <section id="temas" ClassName="seccion-temas">
      <h2>
        ¿Qué aprenderas?
        <br />
      </h2>
      <p>
        Haz clic en una tarjeta para agregarla a la lista 
      </p>
      <div className="grilla-tarjetas">
        {temas.map(function(item){
          return (
            <Tarjeta key={item.titulo} icono={item.icono} titulo={item.titulo}
            descripcion={item.description} nivel={item.nivel} />
          )
        }
      )
        }

      </div>
    </section>
  )
}

//Funcion contacto 
function contacto(){
  const [email, setEmail] =useState ("")
  const [enviado, setEnviado] =useState (False)
  const [error, setError] =useState ("")

function enviar(){
  if (email.includes("@")){
    setEnviado(True)
    setError ("")
  }else {
    setError ("El correo debe incluir @ - ejemplo: nombre@gmail.com ")
  }
}
return(
     <section id="contacto" ClassName="seccion-contacto">
      <h2>
        Suscribete al blog
      </h2>
      <p> Recibe avisos cuando publiquemos nuevo contenido </p>
      {enviado ? (
      <p ClassName="texto-exito">Gracias Te avisaremos </p>
      ):(
    <div>
      <div className="form-fila">
        <input type="text" placeholder="tu@correo.com" value={email}
        onChange={function(e) { setEmail(e.target.value)}} className="input-email" />
        <button className="btn-primario" onClick={enviar}>Suscribirse</button>
      </div>
      {error !== "" && <p className="texto-error"></p>}
      </div>
      )}
    </section>
    )
  }

//Funcion Footer 
function Footer () {
  return (
    <footer ClassName="footer">
      <p>2025 <span>Techblog</span>- Hecho por Erick Ochoa</p>
      <p>Tecnicas de programacion</p>
    </footer>
  )
}

//funcion app
function App({ mostrarSaludo, cambiarFondo, ocultarSeccion }){
  useEffect(function() {
  document.getElementsById("btn-saludo").onclick =mostrarSaludo
  document.getElementsById("btn-color").onclick =cambiarFondo
  document.getElementsById("btn-ocultar").onclick =ocultarSeccion
}, [] )
return(
  <div>
    <Navbar />
    <Hero />
    <SeccionTemas />
    <contacto />
    <Footer />
  </div>
)
}
export default App