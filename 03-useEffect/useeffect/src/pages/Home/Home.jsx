import { useState } from 'react'
import './Home.css'
import { H1 } from '../../components'

export const Home = () => {
    // el estado montajeserá true o false, con un estado inicial en false
    // lo vamos a usar para montar o desmontar el componente H1
    const [ montaje, setMontaje ] = useState(false) 

    // lo que cambie el valor del H1 y se escuchara en el useEffect, en el array de dependencias
    const [cambiaValor, setCambiaValor ] = useState(false)
return (
    <div id="homeContainer">
        {montaje && (
            <H1 title="Componente H1 montado" />

        )
        {/* aquí va el componente que se va a montar y desmontar */}
        <button onClick={() => setMontaje(montajeValue => !montajeValue)}>MONTAR / DESMONTAR </button>

        <button onClick={() => setCambiarValor(cambioValor => !cambioValor)}>CAMBIAR VALOR DEL ARRAY DE DEPENDENCIAS DEL USEEFFECT DEL H1 </button>
    </div>
  )
}