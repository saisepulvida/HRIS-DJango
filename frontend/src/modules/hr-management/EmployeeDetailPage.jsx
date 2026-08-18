import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useAuth } from '../../auth/AuthContext'
import { getEmployee } from './api'

const FIELD_LABELS = [
  ['employee_number', 'Employee Number'],
  ['full_name', 'Full Name'],
  ['date_of_birth', 'Date of Birth'],
  ['gender', 'Gender'],
  ['contact_number', 'Contact Number'],
  ['email', 'Email'],
  ['address', 'Address'],
  ['department_name', 'Department'],
  ['position', 'Position'],
  ['employment_status', 'Employment Status'],
  ['date_hired', 'Date Hired'],
]

export default function EmployeeDetailPage() {
  const { id } = useParams()
  const { isAdmin } = useAuth()
  const [employee, setEmployee] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    getEmployee(id)
      .then(setEmployee)
      .catch(() => setError('Failed to load employee.'))
  }, [id])

  if (error) return <p className="text-red-600">{error}</p>
  if (!employee) return <p className="text-gray-500">Loading...</p>

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-xl font-semibold text-gray-900">{employee.full_name}</h1>
        {isAdmin && (
          <Link
            to={`/hr-management/${id}/edit`}
            className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded px-4 py-2"
          >
            Edit
          </Link>
        )}
      </div>

      <div className="bg-white rounded-lg shadow p-6 grid grid-cols-2 gap-4">
        {FIELD_LABELS.map(([key, label]) => (
          <div key={key}>
            <div className="text-xs uppercase text-gray-500">{label}</div>
            <div className="text-sm text-gray-900">{employee[key] || '—'}</div>
          </div>
        ))}
      </div>

      <Link to="/hr-management" className="inline-block mt-4 text-sm text-blue-600 hover:underline">
        &larr; Back to list
      </Link>
    </div>
  )
}
