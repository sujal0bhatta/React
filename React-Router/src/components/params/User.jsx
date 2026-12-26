import React from 'react'
import { useParams } from 'react-router-dom'

const User = () => {
    const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Keyboard", price: 2000 },
    { id: 3, name: "Mouse", price: 800 }
]
 
    const {id} = useParams()
    const product = products.find(
      p => p.id === parseInt(id)
    )
    
  return (
    <div>
      <h1>{product?.name}</h1>
      <p>Price: ${product?.price}</p>
    </div>
  )
}

export default User
