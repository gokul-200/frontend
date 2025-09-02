import React, { useState } from 'react'
import API from '../api/http'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function Login(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const { setToken } = useAuth()
  const navigate = useNavigate()

  async function submit(e){
    e.preventDefault()
    setLoading(true); setError('')
    try{
      const res = await API.post('/auth/login', { email, password })
      const token = res.data.token
      setToken(token)
      const payload = JSON.parse(atob(token.split('.')[1]||''))
      console.log('Login successful:', payload)
      // Redirect based on role
      if (payload.role === 'EMPLOYEE') navigate('/employee')
      else
      if (payload.role === 'ADMIN') navigate('/admin')
      // else navigate('/')
    }catch(err){

      console.error(err); // Log the error for debugging
      setError(err.response?.data?.message || 'Login failed')
    }finally{ setLoading(false) }
  }

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Login</h2>
      {error && <div className="bg-red-100 text-red-700 p-2 rounded mb-2">{error}</div>}
      <form onSubmit={submit} className="space-y-3">
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="w-full p-2 border rounded"/>
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" className="w-full p-2 border rounded"/>
        <button className="w-full p-2 bg-blue-600 text-white rounded">{loading ? 'Logging in...' : 'Login'}</button>
      </form>
    </div>
  )
}
