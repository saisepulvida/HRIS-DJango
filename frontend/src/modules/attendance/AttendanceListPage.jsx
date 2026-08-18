import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../auth/AuthContext'
import { listAttendance } from './api'

function formatTime(value) {
  if (!value) return '—'
  return new Date(value).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

export default function AttendanceListPage() {
  const { isAdmin } = useAuth()
  const [records, setRecords] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    listAttendance()
      .then(setRecords)
      .catch(() => setError('Failed to load attendance records.'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-xl font-semibold text-gray-900">Attendance</h1>
        {isAdmin && (
          <Link
            to="/attendance/new"
            className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded px-4 py-2"
          >
            Add Record
          </Link>
        )}
      </div>

      {loading && <p className="text-gray-500">Loading...</p>}
      {error && <p className="text-red-600">{error}</p>}

      {!loading && !error && (
        <div className="bg-white rounded-lg shadow overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50 text-gray-600 text-left">
              <tr>
                {isAdmin && <th className="px-4 py-2">Employee</th>}
                <th className="px-4 py-2">Date</th>
                <th className="px-4 py-2">Time In</th>
                <th className="px-4 py-2">Time Out</th>
                <th className="px-4 py-2">Work Hours</th>
                <th className="px-4 py-2">Late (min)</th>
                <th className="px-4 py-2">Undertime (min)</th>
                {isAdmin && <th className="px-4 py-2"></th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {records.map((rec) => (
                <tr key={rec.id}>
                  {isAdmin && <td className="px-4 py-2">{rec.employee_name}</td>}
                  <td className="px-4 py-2">{rec.date}</td>
                  <td className="px-4 py-2">{formatTime(rec.time_in)}</td>
                  <td className="px-4 py-2">{formatTime(rec.time_out)}</td>
                  <td className="px-4 py-2">{rec.work_hours}</td>
                  <td className="px-4 py-2">{rec.late_minutes}</td>
                  <td className="px-4 py-2">{rec.undertime_minutes}</td>
                  {isAdmin && (
                    <td className="px-4 py-2 text-right">
                      <Link to={`/attendance/${rec.id}/edit`} className="text-blue-600 hover:underline">
                        Edit
                      </Link>
                    </td>
                  )}
                </tr>
              ))}
              {records.length === 0 && (
                <tr>
                  <td colSpan={isAdmin ? 8 : 6} className="px-4 py-6 text-center text-gray-500">
                    No attendance records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
