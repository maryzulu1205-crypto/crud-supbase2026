//import { useState } from 'react'
//import reactLogo from './assets/react.svg'
//import viteLogo from './assets/vite.svg'
//import heroImg from './assets/hero.png'
//import './App.css'
import Saludo from "./components/Saludo";

function App() {
  return(
    <div>
      <h1>Ejemplo con Componentes</h1>
      <Saludo nombre= "Ana" />
      <Saludo nombre= "Luis"/>
      <Saludo nombre= "Maria"/>

    </div>
  );
    
}

export default App;
