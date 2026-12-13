import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {

  
  const [count, setCount] = useState(15)

  function increase() {
    if (count < 20) {
      setCount(count + 1)
    } else {
      return
    }
  }

  function decrease() {
    if (count > 0) {
      setCount(count - 1)
    } else {
      return
    }
  }

  return (
  <>
  <h1>SUJAl BHATTA</h1>
  <h2>Counter value: {count}</h2>

  <button onClick={increase}>add value</button><br/>
  <button onClick={decrease}>subtract value</button>
  
  </>
  )
}

export default App
