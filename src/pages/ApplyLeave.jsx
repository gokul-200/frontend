import React, { useState } from 'react'
import API from '../api/http'
import { useNavigate } from 'react-router-dom'

export default function ApplyLeave(){
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const [reason, setReason] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const navigate = useNavigate()

  async function submit(e){
    e.preventDefault()
    setError(''); setSuccess('')
    try{
      await API.post('/leaves', { from, to, reason })
      setSuccess('Leave applied successfully.')
      setTimeout(()=> navigate('/'), 800)
    }catch(err){
      setError(err.response?.data?.message || 'Apply failed')
    }
  }

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-semibold mb-4">Apply for Leave</h2>
      {error && <div className="bg-red-100 text-red-700 p-2 rounded mb-2">{error}</div>}
      {success && <div className="bg-green-100 text-green-700 p-2 rounded mb-2">{success}</div>}
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium">From</label>
          <input type="date" value={from} onChange={e=>setFrom(e.target.value)} className="w-full p-2 border rounded mt-1"/>
        </div>
        <div>
          <label className="block text-sm font-medium">To</label>
          <input type="date" value={to} onChange={e=>setTo(e.target.value)} className="w-full p-2 border rounded mt-1"/>
        </div>
        <div>
          <label className="block text-sm font-medium">Reason</label>
          <textarea value={reason} onChange={e=>setReason(e.target.value)} className="w-full p-2 border rounded mt-1"></textarea>
        </div>
        <div className="flex justify-end">
          <button className="px-4 py-2 bg-indigo-600 text-white rounded">Submit</button>
        </div>
      </form>
    </div>
  )
}
