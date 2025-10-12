import { useState } from 'react'
import './App.css'
import DisplayResume from './components/displayResume'
import InputDetails from './components/inputDetails'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <InputDetails/>

    <DisplayResume/>

    </>
  )
}

export default App
