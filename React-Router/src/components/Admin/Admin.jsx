import React from 'react'
import { Outlet, Link } from 'react-router-dom'

const Admin = () => {
  return (
    <div>
      <nav className='flex flex-row p-7 justify-center items-center gap-4'>
          <Link to="/admin/Orders">Orders</Link>
          <Link to="/admin/Products">Products</Link>
          <Link to="/admin/Users">Users</Link>
      </nav>
      <hr />
      <Outlet />
    </div>
  )
}

export default Admin
