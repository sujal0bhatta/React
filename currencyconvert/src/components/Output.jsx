import React from 'react'
//import {useCurrencyInfo} from '../hooks/currencyinfo'

const Output = () => {
 // const currencyInfo = useCurrencyInfo('USD'); // Replace 'USD' with the desired target currency
  return (
    <div>
       <div className='p-3'>
        <div><h1 className='mx-6 text-white text-4xl'>To</h1></div>
      <input disabled type="number"  className='bg-white border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 mx-5 my-5 h-15 w-80 rounded-2xl'></input>
      <select className='bg-white border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500  h-15 w-20 rounded-2xl'> 
        <option value=""><h1>USD</h1></option>
      </select>
    </div>
    </div>
  )
}

export default Output
