import { useState } from 'react'
import './App.css'
import Head from './components/Head'
import Capa from './components/Capa'
import Paralax from './components/Paralax'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Head/>
      <Capa/>
      <Paralax/>
    </>
  )
}

export default App
