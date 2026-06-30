import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="navbar">
      <Link to="/" style={{ textDecoration: 'none' }}>
        <h1>📋 Task Manager</h1>
      </Link>
      <div className="nav-actions">
        {user ? (
          <>
            <span className="muted">Hi, {user.username}</span>
            <button className="btn btn-secondary btn-sm" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <Link className="link" to="/login">Login</Link>
        )}
      </div>
    </div>
  )
}
