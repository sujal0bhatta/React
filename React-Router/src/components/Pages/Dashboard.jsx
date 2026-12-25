import React from 'react'
import { useNavigate } from 'react-router-dom'

const Dashboard = () => {
  const navigate = useNavigate()
  return (
   <div className="flex flex-col p-7 justify-center items-center gap-4">
       <button onClick={()=> navigate(-1)} className=" bg-blue-500 text-white cursor-pointer p-5 rounded">About</button>
    </div>
  )
}

export default Dashboard
