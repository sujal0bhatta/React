import React from 'react'
import { useTheme } from '../context/context'


const Button = () => {
    const { Theme, darkMode, lightMode } = useTheme();


    const Mode = (e) => {
        const click = true;
        if (click) {
            if (Theme === "light") {
                darkMode();
            } else {
                lightMode();
            }      
    }
}
  return (
    <div className="flex justify-between items-center mb-4 ">
        <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4  rounded dark:bg-blue-500 dark:text-white dark:hover:bg-blue-700 " onClick={Mode}>
            {Theme}
        </button>
    </div>
  )
}

export default Button
