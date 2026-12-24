import React from 'react'

const Swap = ({ swap }) => {
  return (
    <div className='flex justify-center items-center my-4'>
      <button className='bg-gray-600 pointer-cursor text-white px-4 py-2 rounded-md hover:bg-gray-700' onClick={swap}>
        Swap
      </button>
    </div>
  )
}

export default Swap
