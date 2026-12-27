import React from 'react'
import { Outlet, Link } from 'react-router-dom'

const Admin = () => {
  return (
    <div>
      <nav>
        <ul>
          <li><Link to="/admin/orders">Orders</Link></li>
          <li><Link to="/admin/products">Products</Link></li>
          <li><Link to="/admin/users">Users</Link></li>
        </ul>
      </nav>
      <hr />
      <Outlet />
    </div>
  )
}

export default Admin
