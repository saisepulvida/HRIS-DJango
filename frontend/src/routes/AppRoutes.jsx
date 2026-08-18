import { Navigate, Route, Routes } from 'react-router-dom'
import LoginPage from '../auth/LoginPage'
import ProtectedRoute from '../auth/ProtectedRoute'
import MainLayout from '../layouts/MainLayout'
import EmployeeDetailPage from '../modules/hr-management/EmployeeDetailPage'
import EmployeeFormPage from '../modules/hr-management/EmployeeFormPage'
import EmployeeListPage from '../modules/hr-management/EmployeeListPage'
import AttendanceFormPage from '../modules/attendance/AttendanceFormPage'
import AttendanceListPage from '../modules/attendance/AttendanceListPage'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      <Route
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/" element={<Navigate to="/attendance" replace />} />

        <Route path="/attendance" element={<AttendanceListPage />} />
        <Route path="/attendance/new" element={<AttendanceFormPage />} />
        <Route path="/attendance/:id/edit" element={<AttendanceFormPage />} />

        <Route path="/hr-management" element={<EmployeeListPage />} />
        <Route path="/hr-management/new" element={<EmployeeFormPage />} />
        <Route path="/hr-management/:id" element={<EmployeeDetailPage />} />
        <Route path="/hr-management/:id/edit" element={<EmployeeFormPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
