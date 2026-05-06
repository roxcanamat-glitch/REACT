import { useState } from 'react'
import './App.css'
import { Home } from './pages/Home/Home'

const App = () => {
  const [count, setCount] = useState(0)

  return (
    <>
    <Home />
    </>
  )
}

export default App
