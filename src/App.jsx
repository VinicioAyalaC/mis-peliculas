import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'


//componente hijo
function Pelicula({titulo}){

    const [esFavorita, setEsFavorita] = useState(false);
    
    return  (

      <p onClick={()=> setEsFavorita(!esFavorita)}>
          {titulo}  
          {esFavorita ? "⭐" : ""}
      </p>

    ); 

}



//App: es lo que se ve en pantalla
function App() {

  const [peliculas, setPeliculas] = useState(["60 segundos", "El ilusionista", "Mundo Acuatico", "Nueve"]);
  
  const [nuevoTitulo, setNuevoTitulo] = useState("");

      function agregarPelicula(){
        if(nuevoTitulo === ""){
          return;
        }
        setPeliculas([...peliculas, nuevoTitulo]);
        setNuevoTitulo("");
      }



  return (

    <div>
        <h1>Mis peliculas favoritas</h1>

        {peliculas.map( 
                      (item) => (<Pelicula key={item} titulo={item} />)    
                      )}
        
        
        <div>
          <input type="text"  value={nuevoTitulo}  onChange={(e)=> setNuevoTitulo(e.target.value)}  placeholder="Nombre de la pelicula: " />
          <button onClick={agregarPelicula}> Agregar </button>
        </div>

    </div>


  );//fin return

}//fin App

export default App
