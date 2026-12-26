import React from 'react'
import {useSearchParams} from 'react-router-dom'

const Product = () => {
  const [searchParams,setSearchParams] = useSearchParams()
  const id = searchParams.get('id')

  return (
    <div>
        <div className="flex flex-row p-7 justify-center items-center gap-4">
        <button className=" bg-blue-500 text-white cursor-pointer p-5 rounded" onClick={()=> setSearchParams({id: 1}) }>Product 1</button>
      <button className=" bg-blue-500 text-white cursor-pointer p-5 rounded" onClick={()=> setSearchParams({id: 2}) }>Product 2</button>
      <button className=" bg-blue-500 text-white cursor-pointer p-5 rounded" onClick={()=> setSearchParams({id: 3}) }>Product 3</button>
      <button className=" bg-blue-500 text-white cursor-pointer p-5 rounded" onClick={()=> setSearchParams({}) }>Reset</button>
      </div>
      <h1>Products</h1>
      <h2>Product ID: {id || 'all ids'}</h2>
      
    </div>
  )
}

export default Product
