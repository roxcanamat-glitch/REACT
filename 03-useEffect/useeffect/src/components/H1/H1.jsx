import { useEffect, useState } from 'react'

export const H1 = (props) => {
    useEffect(() => {
       console.log('H1 montado :ok_hand:')
        return () => {
            console.log('H1 desmontado :broken_heart:')
        }
    }, [])
  return (
    <h1>
        {props.title}
    </h1>
  )
}



//! TEORIA

//* 1) --- Sin array de dependencias - NO recomendado, pierde su efecto

    // useEffect(() => {
    //     console.log('Esta lógica solo se ejecutará en cads renderizado')
    // })

//* 2) --- Array de dependencias vacío
    // useEffect(() => {
    //     console.log('La lógica se ejecuta una sola vez, cuando el componente se monta');
    // }, [])

//* 3) --- Escuchando algo en su array de dependencias -- MÁS USADO Y ÚTIL

    // useEffect(() => {
    //     console.log(`La lógica se ejecuta cada vez que ${algo} cambie`);
    // }, [algo])