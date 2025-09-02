// import React, { useEffect, useState } from 'react'
// import API from '../api/http'
// import { useAuth } from '../context/AuthContext'
// import { Link } from 'react-router-dom'

// export default function EmployeeDashboard(){
//   const [leaves, setLeaves] = useState([])
//   const [loading, setLoading] = useState(true)
//   const { user } = useAuth()

//   useEffect(()=>{
//     async function load(){
//       setLoading(true)
//       try{
//         const res = await API.get('/leaves/my')
//         setLeaves(res.data || [])
//       }catch(err){
//         console.error(err)
//       }finally{ setLoading(false) }
//     }
//     load()
//   }, [])

//   return (
//     <div>
//       <div className="flex items-center justify-between mb-4">
//         <h2 className="text-2xl font-semibold">Hi, {user?.name}</h2>
//         <Link to="/apply" className="px-3 py-2 bg-blue-600 text-white rounded">Apply Leave</Link>
//       </div>
//       <div className="bg-white p-4 rounded shadow">
//         <h3 className="font-semibold mb-3">Your Leave Requests</h3>
//         {loading ? <div>Loading...</div> : leaves.length === 0 ? <div>No requests found.</div> : (
//           <table className="w-full text-left">
//             <thead><tr className="text-sm text-gray-600"><th>From</th><th>To</th><th>Reason</th><th>Status</th></tr></thead>
//             <tbody>
//               {leaves.map(l=>(
//                 <tr key={l.id} className="border-t">
//                   <td className="py-2">{l.from}</td>
//                   <td>{l.to}</td>
//                   <td>{l.reason}</td>
//                   <td className="font-medium">{l.status}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         )}
//       </div>
//     </div>
//   )
// }

// src/pages/EmployeeDashboard.jsx
import React, { useEffect, useState } from 'react';
import API from '../api/http';
import { useAuth } from '../context/AuthContext';

export default function EmployeeDashboard() {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ from: '', to: '', reason: '' });
  const { user } = useAuth();

  const fmt = (d) => {
    if (!d) return '';
    try {
      return new Date(d).toLocaleDateString(undefined, {
        year: 'numeric', month: 'short', day: '2-digit',
      });
    } catch { return d; }
  };

  async function loadMyLeaves(controller) {
    setLoading(true);
    try {
      // matches: GET /api/employee/leave/my
      const res = await API.get('/employee/leave/my', { signal: controller?.signal });
      setLeaves(res.data || []);
    } catch (err) {
      if (err?.code !== 'ERR_CANCELED') console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const controller = new AbortController();
    loadMyLeaves(controller);
    return () => controller.abort();
  }, []);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const validateForm = () => {
    if (!form.from || !form.to || !form.reason.trim()) return 'All fields are required';
    const from = new Date(form.from);
    const to = new Date(form.to);
    if (Number.isNaN(+from) || Number.isNaN(+to)) return 'Invalid dates';
    if (to < from) return '"To" date must be on or after "From" date';
    return null;
  };

  const submit = async (e) => {
    e.preventDefault();
    const err = validateForm();
    if (err) {
      alert(err);
      return;
    }
    setSubmitting(true);
    try {
      // matches: POST /api/employee/leave/apply
      await API.post('/employee/leave/apply', {
        from: form.from,
        to: form.to,
        reason: form.reason.trim(),
      });
      setForm({ from: '', to: '', reason: '' });
      await loadMyLeaves();
    } catch (error) {
      console.error(error);
      alert('Failed to apply leave');
    } finally {
      setSubmitting(false);
    }
  };

  const cancelLeave = async (id) => {
    if (!window.confirm('Cancel this pending leave?')) return;
    try {
      // matches: DELETE /api/employee/leave/{id}
      await API.delete(`/employee/leave/${id}`);
      await loadMyLeaves();
    } catch (e) {
      console.error(e);
      alert('Failed to cancel leave');
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Employee Dashboard</h2>

      {/* Apply Leave */}
      <div className="bg-white p-4 rounded shadow mb-6">
        <h3 className="text-lg font-semibold mb-3">Apply for Leave</h3>
        <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
          <div>
            <label className="block text-sm text-gray-600 mb-1">From</label>
            <input
              type="date"
              name="from"
              value={form.from}
              onChange={onChange}
              className="w-full border rounded p-2"
              required
            />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">To</label>
            <input
              type="date"
              name="to"
              value={form.to}
              onChange={onChange}
              className="w-full border rounded p-2"
              required
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm text-gray-600 mb-1">Reason</label>
            <input
              type="text"
              name="reason"
              value={form.reason}
              onChange={onChange}
              placeholder="Brief reason"
              className="w-full border rounded p-2"
              required
            />
          </div>
          <div className="md:col-span-4 flex justify-end">
            <button
              type="submit"
              disabled={submitting}
              className="px-4 py-2 rounded bg-blue-600 hover:bg-blue-700 text-white"
            >
              {submitting ? 'Submitting...' : 'Apply'}
            </button>
          </div>
        </form>
      </div>

      {/* Your Leaves */}
      <div className="bg-white p-4 rounded shadow">
        <h3 className="text-lg font-semibold mb-3">Your Leaves</h3>
        {loading ? (
          <div>Loading...</div>
        ) : leaves.length === 0 ? (
          <div>No leaves yet.</div>
        ) : (
          <table className="w-full text-left">
            <thead>
              <tr className="text-sm text-gray-600">
                <th className="py-2">From</th>
                <th>To</th>
                <th>Reason</th>
                <th>Status</th>
                <th className="w-32">Action</th>
              </tr>
            </thead>
            <tbody>
              {leaves.map((l) => {
                const status = (l.status || '').toString().toUpperCase();
                const isPending = status === 'PENDING';
                return (
                  <tr key={l.id} className="border-t">
                    <td className="py-2">{fmt(l.from || l.startDate)}</td>
                    <td>{fmt(l.to || l.endDate)}</td>
                    <td>{l.reason}</td>
                    <td className="font-medium">{status}</td>
                    <td>
                      {isPending ? (
                        <button
                          onClick={() => cancelLeave(l.id)}
                          className="px-2 py-1 rounded text-white bg-gray-600 hover:bg-gray-700"
                        >
                          Cancel
                        </button>
                      ) : (
                        <span className="text-gray-400 text-sm">—</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
