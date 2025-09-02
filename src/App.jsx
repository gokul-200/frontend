// import React from 'react'
// import { Routes, Route, Navigate } from 'react-router-dom'
// import Login from './pages/Login'
// import Register from './pages/Register'
// import EmployeeDashboard from './pages/EmployeeDashboard'
// import AdminDashboard from './pages/AdminDashboard'
// import ApplyLeave from './pages/ApplyLeave'
// import NavBar from './components/NavBar'
// import { useAuth } from './context/AuthContext'

// function Protected({ children, adminOnly=false }){
//   const { token, user } = useAuth()
//   if (!token) return <Navigate to="/login" replace />
//   if (adminOnly && user?.role !== 'admin') return <Navigate to="/" replace />
//   return children
// }

// export default function App(){
//   return (
//     <div className="min-h-screen bg-gray-50">
//       <NavBar />
//       <div className="container mx-auto p-4">
//         <Routes>
//           <Route path="/" element={<Protected><EmployeeDashboard /></Protected>} />
//           <Route path="/apply" element={<Protected><ApplyLeave /></Protected>} />
//           <Route path="/admin" element={<Protected adminOnly={true}><AdminDashboard /></Protected>} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/register" element={<Register />} />
//         </Routes>
//       </div>
//     </div>
//   )
// }






// src/App.jsx (example)
// import React from 'react';
// import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import { AuthProvider } from './context/AuthContext';
// import ProtectedRoute from './routes/ProtectedRoute';
// import AdminDashboard from './pages/AdminDashboard';
// import EmployeeDashboard from './pages/EmployeeDashboard';

// const Login = React.lazy(() => import('./pages/Login')); // if you have one
// const Forbidden = () => <div className="p-6">403 – Forbidden</div>;

// export default function App() {
//   return (
//     <AuthProvider>
//       <BrowserRouter>
//         <React.Suspense fallback={<div className="p-6">Loading...</div>}>
//           <Routes>
//             <Route path="/login" element={<Login />} />
//             <Route path="/403" element={<Forbidden />} />

//             {/* Employee-only */}
//             <Route element={<ProtectedRoute roles={['EMPLOYEE']} />}>
//               <Route path="/employee" element={<EmployeeDashboard />} />
//             </Route>

//             {/* Admin-only */}
//             <Route element={<ProtectedRoute roles={['ADMIN']} />}>
//               <Route path="/admin" element={<AdminDashboard />} />
//             </Route>
//           </Routes>
//         </React.Suspense>
//       </BrowserRouter>
//     </AuthProvider>
//   );
// }



import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import EmployeeDashboard from './pages/EmployeeDashboard';
import AdminDashboard from './pages/AdminDashboard';
import ApplyLeave from './pages/ApplyLeave';
import NavBar from './components/NavBar';
import ProtectedRoute from './routes/ProtectedRoute';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <NavBar />
      <div className="container mx-auto p-4">
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Employee Routes */}
          <Route
            path="/employee"
            element={
              <ProtectedRoute role="EMPLOYEE">
                <EmployeeDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/apply"
            element={
              <ProtectedRoute role="EMPLOYEE">
                <ApplyLeave />
              </ProtectedRoute>
            }
          />

          {/* Admin Routes */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute role="ADMIN">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          {/* Default fallback */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>
    </div>
  );
}
