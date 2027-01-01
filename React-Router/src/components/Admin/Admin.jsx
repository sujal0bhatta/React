import React from 'react'
import { Outlet, NavLink, useLocation } from 'react-router-dom'

const Admin = () => {

  const location = useLocation();
  return (
    <div>
      <h1>Admin Panel</h1>

      <p>Current Location: {location.pathname}</p>
      <p>Location search: {location.search}</p>


      <nav className='flex flex-row p-7 justify-center items-center gap-4'>
          <NavLink to="/admin/Orders" className={({ isActive }) => isActive ? 'bg-blue-500 text-white' : 'hover:bg-gray-200'}>Orders</NavLink>
          <NavLink to="/admin/Products" className={({ isActive }) => isActive ? 'bg-green-500 text-white' : 'hover:bg-gray-200'}>Products</NavLink>
          <NavLink to="/admin/Users" className={({ isActive }) => isActive ? 'bg-red-500 text-white' : 'hover:bg-gray-200'}>Users</NavLink>
      </nav>
      <hr />
      <Outlet />
    </div>
  )
}

export default Admin
