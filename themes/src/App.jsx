import { useState, useEffect } from 'react'
import { ThemeProvider } from '../context/context'

import './App.css'
import Card from '../components/Card'
import Button from '../components/Button'

function App() {
  const [Theme, setTheme] = useState("dark");

  const darkMode = () => {
    setTheme("dark");
  };
  
  const lightMode = () => {
    setTheme("light");
  };

  useEffect(() => {
    if (Theme === "light") {
      document.body.classList.add( "dark","light");
    } else {
      document.body.classList.remove("dark","light");
    }
  }, [Theme]);


  return (
    <ThemeProvider value={{  Theme, darkMode, lightMode }}>
      <div className="max-w-sm rounded overflow-hidden shadow-lg p-4 bg-gray-500 mx-auto my-50 border border-gray-300 dark:bg-gray-800 dark:text-white">
    <Button />
     <Card />
    </div>
      </ThemeProvider>

  )
}

export default App
