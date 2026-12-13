import React from 'react'
import {useState} from 'react'

const App = () => {
  const [color, setColor] = useState('white')
  return (
    <div className='w-screen h-screen flex justify-center items-center duration-100 ' style={{ backgroundColor: color }}  >
      <div className='flex flex-row gap-4 bottom-5 absolute bg-blue-200 px-3 py-2 rounded-lg shadow-lg'>
        <button className='bg-red-500 text-white px-4 py-2 gap-4 rounded' onClick={() => setColor('red')}>Red</button>
        <button className='bg-blue-500 text-white px-4 py-2 rounded' onClick={() => setColor('blue')}>Blue</button>
        <button className='bg-green-500 text-white px-4 py-2 rounded' onClick={() => setColor('green')}>Green</button>
        <button className='bg-yellow-500 text-white px-4 py-2 rounded' onClick={() => setColor('yellow')}>Yellow</button>
        <button className='bg-purple-500 text-white px-4 py-2 rounded' onClick={() => setColor('purple')}>Purple</button>
        <button className='bg-gray-500 text-white px-4 py-2 rounded' onClick={() => setColor('gray')}>Gray</button>


      </div>
      
    </div>
  )
}

export default App
