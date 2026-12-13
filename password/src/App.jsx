import { useCallback, useState, useEffect,useRef } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [length, setLength] = useState(8)
  const [includeNumbers, setIncludeNumbers] = useState(false)
  const [Symbols, setSymbols] = useState(false)
  const [password, setPassword] = useState('')

const pass = useCallback(() => {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'
  const numbers = '0123456789'
  const symbols = '!@#$%^&*()_+[]{}|;:,.<>?'

  let char= characters;
  if (includeNumbers) {
    char += numbers;
  }
  if (Symbols) {
    char += symbols;
  }

  let generatedPassword = ''
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * char.length)
    generatedPassword += char[randomIndex]
  }
  setPassword(generatedPassword)

}, [length, includeNumbers, Symbols, setPassword])

useEffect(() => {
  pass()
}, [pass])

const passref=useRef(pass);

const copyToClipboard = () => {
  window.navigator.clipboard.writeText(password)
}

  return (
   <>
   <div className="flex align-center justify-center my-8">
   <div className=" justify-center align-items bg-blue-700 w-200 h-auto rounded-lg p-4"> 
    <h1 className="text-3xl font-bold text-center text-white my-4 mx-auto">Password Generator</h1>
   
    <div className="flex gap-4 my-4  ">
      <input className="bg-gray-200 w-full p-4 rounded-lg " type="text" ref={passref} readonly value={password} ></input>
      <button className="bg-blue-500 text-white px-4 py-2 rounded-lg" onClick={copyToClipboard}>
        Copy
      </button>
    </div>

    <div className="flex gap-4 my-4">
      <input type="range" min="8" max="20" value={length} onChange={(e) => setLength(e.target.value)} />
      <span className="text-white mx-4">length:{length}</span>
      <input type="checkbox" checked={includeNumbers} onChange={(e) => setIncludeNumbers(e.target.checked)} />
      <span className="text-white mx-0.01">Include Numbers</span>
      <input type="checkbox" checked={Symbols} onChange={(e) => setSymbols(e.target.checked)} />
      <span className="text-white mx-4">Include Symbols</span>  
    </div>
     </div>
    </div>
   </>
  )
}

export default App
