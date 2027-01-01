import React from 'react'

const Card = () => {
  return (
    <div>
        <img className="w-full" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRzyneGsA2lAxxvAYuq-pMq1fiAQdlFUM2bQwc4WG_YA&s=10" alt="Card image" />
        <h1 className="text-xl text-white font-bold mb-2 my-2">How to earn money per month for free !!!!</h1>
       <div className="flex justify-between items-center">
         <h3 className="text-lg font-semibold shadow-md bg-pink-500 text-white p-2 w-25 my-4 rounded ">RS 1000</h3>
        <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
            Buy Now
        </button>
       </div>
      
    </div>
  )
}

export default Card
