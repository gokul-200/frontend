// import React from 'react'
// import { Navigate } from 'react-router-dom'
// import { useAuth } from '../context/AuthContext'

// export default function ProtectedRoute({ children, role }){
//   const { user } = useAuth()
//   if(!user) return <Navigate to="/login" replace />
//   if(role && user.role !== role) return <Navigate to="/login" replace />
//   return children
// }





// src/routes/ProtectedRoute.jsx
// import React from 'react';
// import { Navigate, Outlet } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';

// export default function ProtectedRoute({ roles, redirectTo = '/login' }) {
//   const { user } = useAuth();

//   if (!user) {
//     return <Navigate to={redirectTo} replace />;
//   }

//   if (roles?.length && !roles.includes(user.role)) {
//     return <Navigate to="/403" replace />;
//   }

//   return <Outlet />;
// }


import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function ProtectedRoute({ children, role }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (role && user.role !== role) return <Navigate to="/login" replace />;
  return children;
}
