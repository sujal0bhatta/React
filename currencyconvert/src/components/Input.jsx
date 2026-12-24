import React from 'react'

const Input = ({ From, setFrom, Currency, setCurrency, currencyCodes }) => {
  return (
    <div className='p-3'>
      <h1 className='mx-6 text-white text-4xl'>From</h1>

      <input
        type="number"
        value={From}
        onChange={(e) => setFrom(e.target.value)}
        className='bg-white text-2xl border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 mx-5 my-5 h-15 w-80 rounded-2xl'
      />

      <select
        value={Currency}
        onChange={(e) => setCurrency(e.target.value)}
        className='bg-white text-2xl border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 h-15 w-20 rounded-2xl'
      >
        {currencyCodes.map((currency) => (
    <option key={currency} value={currency}>
      {currency}
    </option>
  ))}
      </select>
    </div>
  )
}

export default Input