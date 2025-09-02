import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function NavBar(){
  const { user, logout } = useAuth()

  return (
    <nav className="bg-white shadow">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="text-xl font-bold">LMS</div>
          <div className="text-sm text-gray-500">Leave Management System</div>
        </div>
        <div className="flex items-center gap-3">
          {user ? (
            <>
              <Link to="/" className="px-3 py-1 rounded hover:bg-gray-100">Dashboard</Link>
              <Link to="/apply" className="px-3 py-1 rounded hover:bg-gray-100">Apply Leave</Link>
              {user.role === 'admin' && <Link to="/admin" className="px-3 py-1 rounded hover:bg-gray-100">Admin</Link>}
              <button onClick={logout} className="px-3 py-1 bg-red-500 text-white rounded">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="px-3 py-1 rounded hover:bg-gray-100">Login</Link>
              <Link to="/register" className="px-3 py-1 rounded hover:bg-gray-100">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
