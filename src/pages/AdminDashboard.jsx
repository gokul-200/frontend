// import React, { useEffect, useState } from 'react'
// import API from '../api/http'

// export default function AdminDashboard(){
//   const [requests, setRequests] = useState([])
//   const [loading, setLoading] = useState(true)

//   useEffect(()=>{
//     async function load(){
//       setLoading(true)
//       try{
//         const res = await API.get('/leaves/all')
//         setRequests(res.data || [])
//       }catch(err){ console.error(err) }finally{ setLoading(false) }
//     }
//     load()
//   }, [])

//   async function updateStatus(id, status){
//     try{
//       await API.patch(`/leaves/${id}`, { status })
//       setRequests(r => r.map(x => x.id === id ? { ...x, status } : x))
//     }catch(err){
//       console.error(err); alert('Action failed')
//     }
//   }

//   return (
//     <div>
//       <h2 className="text-2xl font-semibold mb-4">Admin Dashboard</h2>
//       <div className="bg-white p-4 rounded shadow">
//         {loading ? <div>Loading...</div> : requests.length === 0 ? <div>No requests.</div> : (
//           <table className="w-full text-left">
//             <thead><tr className="text-sm text-gray-600"><th>Employee</th><th>From</th><th>To</th><th>Reason</th><th>Status</th><th>Action</th></tr></thead>
//             <tbody>
//               {requests.map(r=>(
//                 <tr key={r.id} className="border-t">
//                   <td className="py-2">{r.applicantName || r.applicantEmail}</td>
//                   <td>{r.from}</td>
//                   <td>{r.to}</td>
//                   <td>{r.reason}</td>
//                   <td className="font-medium">{r.status}</td>
//                   <td className="space-x-2">
//                     <button onClick={()=>updateStatus(r.id,'approved')} className="px-2 py-1 bg-green-600 text-white rounded">Approve</button>
//                     <button onClick={()=>updateStatus(r.id,'rejected')} className="px-2 py-1 bg-red-600 text-white rounded">Reject</button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         )}
//       </div>
//     </div>
//   )
// }

// import React, { useEffect, useState } from 'react'
// import API from '../api/http' // your axios instance

// export default function AdminDashboard() {
//   const [requests, setRequests] = useState([])
//   const [loading, setLoading] = useState(true)
//   const [action, setAction] = useState(null) // { id, type: 'approve'|'reject' }
//   const [remark, setRemark] = useState('')   // admin remark (optional)
//   const [submitting, setSubmitting] = useState(false)

//   useEffect(() => {
//     let cancelled = false
//     async function load() {
//       setLoading(true)
//       try {
//         // ✅ matches: GET /api/admin/leave/all
//         const res = await API.get('/api/admin/leave/all')
//         if (!cancelled) setRequests(res.data || [])
//       } catch (err) {
//         console.error(err)
//       } finally {
//         if (!cancelled) setLoading(false)
//       }
//     }
//     load()
//     return () => { cancelled = true }
//   }, [])

//   function openAction(id, type) {
//     setRemark('')
//     setAction({ id, type }) // open modal
//   }

//   function closeAction() {
//     setAction(null)
//     setRemark('')
//   }

//   async function submitAction() {
//     if (!action) return
//     const { id, type } = action
//     setSubmitting(true)

//     // optimistic UI update
//     const nextStatus = type === 'approve' ? 'APPROVED' : 'REJECTED'
//     setRequests(rs => rs.map(x => x.id === id ? { ...x, status: nextStatus, _updating: true } : x))

//     try {
//       // ✅ matches backend:
//       // PUT /api/admin/leave/{id}/approve
//       // PUT /api/admin/leave/{id}/reject
//       const url = type === 'approve'
//         ? `/api/admin/leave/${id}/approve`
//         : `/api/admin/leave/${id}/reject`

//       // ---- CURRENT BACKEND (no remark support) ----
//       await API.put(url)

//       // ---- IF BACKEND ADDS REMARK SUPPORT ----
//       // Option A: accept JSON body
//       // await API.put(url, { remark })
//       // Option B: accept query param
//       // await API.put(`${url}?remark=${encodeURIComponent(remark)}`)

//       setRequests(rs => rs.map(x => x.id === id ? ({ ...x, status: nextStatus, _updating: false }) : x))
//       closeAction()
//     } catch (err) {
//       console.error(err)
//       alert(`${type === 'approve' ? 'Approve' : 'Reject'} failed`)
//       // revert by refetching
//       try {
//         const res = await API.get('/api/admin/leave/all')
//         setRequests(res.data || [])
//       } catch {}
//       setSubmitting(false)
//       closeAction()
//     }
//   }

//   const fmt = (d) => {
//     if (!d) return ''
//     try { return new Date(d).toLocaleDateString() } catch { return d }
//   }

//   return (
//     <div>
//       <h2 className="text-2xl font-semibold mb-4">Admin Dashboard</h2>

//       <div className="bg-white p-4 rounded shadow">
//         {loading ? (
//           <div>Loading...</div>
//         ) : requests.length === 0 ? (
//           <div>No leave requests.</div>
//         ) : (
//           <table className="w-full text-left">
//             <thead>
//               <tr className="text-sm text-gray-600">
//                 <th className="py-2">Employee</th>
//                 <th>From</th>
//                 <th>To</th>
//                 <th>Reason</th>
//                 <th>Status</th>
//                 <th>Action</th>
//               </tr>
//             </thead>
//             <tbody>
//               {requests.map(r => {
//                 const status = (r.status || '').toString().toUpperCase()
//                 const isPending = status === 'PENDING'
//                 return (
//                   <tr key={r.id} className="border-t">
//                     <td className="py-2">
//                       <div className="font-medium">{r.applicantName || r.employeeName || r.applicantEmail}</div>
//                       <div className="text-xs text-gray-500">{r.applicantEmail || r.employeeEmail}</div>
//                     </td>
//                     <td>{fmt(r.from || r.startDate)}</td>
//                     <td>{fmt(r.to || r.endDate)}</td>
//                     <td>{r.reason}</td>
//                     <td className="font-medium">{status}</td>
//                     <td className="space-x-2">
//                       <button
//                         onClick={() => openAction(r.id, 'approve')}
//                         disabled={!isPending || r._updating}
//                         className={`px-2 py-1 rounded text-white ${isPending ? 'bg-green-600 hover:bg-green-700' : 'bg-gray-400 cursor-not-allowed'}`}
//                       >
//                         Approve
//                       </button>
//                       <button
//                         onClick={() => openAction(r.id, 'reject')}
//                         disabled={!isPending || r._updating}
//                         className={`px-2 py-1 rounded text-white ${isPending ? 'bg-red-600 hover:bg-red-700' : 'bg-gray-400 cursor-not-allowed'}`}
//                       >
//                         Reject
//                       </button>
//                     </td>
//                   </tr>
//                 )
//               })}
//             </tbody>
//           </table>
//         )}
//       </div>

//       {/* Simple modal for admin remark (optional) */}
//       {action && (
//         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
//           <div className="bg-white w-full max-w-md rounded shadow-lg p-4">
//             <h3 className="text-lg font-semibold mb-2 capitalize">
//               {action.type} Leave
//             </h3>
//             <p className="text-sm text-gray-600 mb-2">
//               Add a remark (optional). {/* NOTE: backend currently ignores this unless you add support */}
//             </p>
//             <textarea
//               className="w-full border rounded p-2 min-h-[100px]"
//               placeholder="Reason / note for this decision"
//               value={remark}
//               onChange={e => setRemark(e.target.value)}
//             />
//             <div className="mt-4 flex justify-end gap-2">
//               <button
//                 disabled={submitting}
//                 onClick={closeAction}
//                 className="px-3 py-1 rounded border"
//               >
//                 Cancel
//               </button>
//               <button
//                 disabled={submitting}
//                 onClick={submitAction}
//                 className={`px-3 py-1 rounded text-white ${action.type === 'approve' ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'}`}
//               >
//                 {submitting ? 'Please wait...' : (action.type === 'approve' ? 'Approve' : 'Reject')}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }

// src/pages/AdminDashboard.jsx
import React, { useEffect, useState } from 'react';
import API from '../api/http';
import { useAuth } from '../context/AuthContext';

export default function AdminDashboard() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [action, setAction] = useState(null); // { id, type: 'approve' | 'reject' }
  const [remark, setRemark] = useState('');   // backend currently doesn't take it
  const [submitting, setSubmitting] = useState(false);
  const { user } = useAuth(); // not strictly required here, but available if you show admin info

  const fmt = (d) => {
    if (!d) return '';
    try {
      return new Date(d).toLocaleDateString(undefined, {
        year: 'numeric', month: 'short', day: '2-digit',
      });
    } catch {
      return d;
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    (async () => {
      setLoading(true);
      try {
        // matches: GET /api/admin/leave/all
        const res = await API.get('/admin/leave/all', { signal: controller.signal });
        setRequests(res.data || []);
      } catch (err) {
        if (err?.code !== 'ERR_CANCELED') console.error(err);
      } finally {
        setLoading(false);
      }
    })();
    return () => controller.abort();
  }, []);

  function openAction(id, type) {
    setRemark('');
    setAction({ id, type });
  }
  function closeAction() {
    setAction(null);
    setRemark('');
  }

  async function submitAction() {
    if (!action) return;
    const { id, type } = action;
    setSubmitting(true);

    // optimistic update
    const nextStatus = type === 'approve' ? 'APPROVED' : 'REJECTED';
    setRequests((rs) =>
      rs.map((x) => (x.id === id ? { ...x, status: nextStatus, _updating: true } : x))
    );

    try {
      const url = type === 'approve'
        ? `/admin/leave/${id}/approve`
        : `/admin/leave/${id}/reject`;

      // Backend doesn't accept remark now
      await API.put(url);

      setRequests((rs) =>
        rs.map((x) => (x.id === id ? { ...x, status: nextStatus, _updating: false } : x))
      );
      closeAction();
    } catch (err) {
      console.error(err);
      // revert by refetch
      try {
        const res = await API.get('/admin/leave/all');
        setRequests(res.data || []);
      } catch {}
      setSubmitting(false);
      closeAction();
    }
  }

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Admin Dashboard</h2>

      <div className="bg-white p-4 rounded shadow">
        {loading ? (
          <div>Loading...</div>
        ) : requests.length === 0 ? (
          <div>No leave requests.</div>
        ) : (
          <table className="w-full text-left">
            <thead>
              <tr className="text-sm text-gray-600">
                <th className="py-2">Employee</th>
                <th>From</th>
                <th>To</th>
                <th>Reason</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((r) => {
                const status = (r.status || '').toString().toUpperCase();
                const isPending = status === 'PENDING';
                return (
                  <tr key={r.id} className="border-t">
                    <td className="py-2">
                      <div className="font-medium">
                        {r.applicantName || r.employeeName || r.applicantEmail || r.employeeEmail}
                      </div>
                      <div className="text-xs text-gray-500">
                        {r.applicantEmail || r.employeeEmail}
                      </div>
                    </td>
                    <td>{fmt(r.from || r.startDate)}</td>
                    <td>{fmt(r.to || r.endDate)}</td>
                    <td>{r.reason}</td>
                    <td className="font-medium">{status}</td>
                    <td className="space-x-2">
                      <button
                        onClick={() => openAction(r.id, 'approve')}
                        disabled={!isPending || r._updating || submitting}
                        className={`px-2 py-1 rounded text-white ${
                          isPending ? 'bg-green-600 hover:bg-green-700' : 'bg-gray-400 cursor-not-allowed'
                        }`}
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => openAction(r.id, 'reject')}
                        disabled={!isPending || r._updating || submitting}
                        className={`px-2 py-1 rounded text-white ${
                          isPending ? 'bg-red-600 hover:bg-red-700' : 'bg-gray-400 cursor-not-allowed'
                        }`}
                      >
                        Reject
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      {/* Simple modal for optional remark */}
      {action && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-md rounded shadow-lg p-4" role="dialog" aria-modal="true">
            <h3 className="text-lg font-semibold mb-2 capitalize">
              {action.type} Leave
            </h3>
            <p className="text-sm text-gray-600 mb-2">
              Add a remark (optional). {/* backend currently ignores remark */}
            </p>
            <textarea
              className="w-full border rounded p-2 min-h-[100px]"
              placeholder="Reason / note for this decision"
              value={remark}
              onChange={(e) => setRemark(e.target.value)}
            />
            <div className="mt-4 flex justify-end gap-2">
              <button
                disabled={submitting}
                onClick={closeAction}
                className="px-3 py-1 rounded border"
              >
                Cancel
              </button>
              <button
                disabled={submitting}
                onClick={submitAction}
                className={`px-3 py-1 rounded text-white ${
                  action.type === 'approve' ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'
                }`}
              >
                {submitting ? 'Please wait...' : (action.type === 'approve' ? 'Approve' : 'Reject')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
