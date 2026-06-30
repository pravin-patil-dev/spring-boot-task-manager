import React, { createContext, useContext, useState } from 'react'
import { login as loginApi, register as registerApi } from '../api/authApi'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const username = localStorage.getItem('username')
    return username ? { username } : null
  })

  const login = async (credentials) => {
    const res = await loginApi(credentials)
    localStorage.setItem('token', res.data.token)
    localStorage.setItem('username', res.data.username)
    setUser({ username: res.data.username })
  }

  const register = async (data) => {
    const res = await registerApi(data)
    localStorage.setItem('token', res.data.token)
    localStorage.setItem('username', res.data.username)
    setUser({ username: res.data.username })
  }

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('username')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
