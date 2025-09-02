# LMS Frontend (Updated)

This frontend is updated to fully integrate with the provided backend.

## Run
1. cd frontend
2. npm install
3. Create `.env` with `VITE_API_BASE=http://localhost:8080/api`
4. npm run dev

## Features implemented
- Login / Register with JWT stored in localStorage
- Protected routes and role-based redirect (admin vs employee)
- Employee: Apply leave + view own leaves
- Admin: View all leave requests + Approve/Reject
- Axios interceptors attach token and handle 401 by clearing auth
