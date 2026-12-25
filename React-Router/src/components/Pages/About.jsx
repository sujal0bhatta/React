import React from 'react'
import { useNavigate } from 'react-router-dom'

const About = () => {
  const navigate = useNavigate()
  return (
    <div className="flex flex-col p-7 justify-center items-center gap-4">
       <button onClick={()=> navigate('/dashboard')} className=" bg-blue-500 text-white cursor-pointer p-5 rounded">Dashboard</button>
    </div>
  )
}

export default About
