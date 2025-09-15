import { useState } from 'react'
import './App.css'
import DribbbleSearchUI from './DribbleSearch'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <DribbbleSearchUI />
    </>
  )
}

export default App
