import { useEffect, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../../auth/AuthContext'
import { listEmployees } from '../hr-management/api'
import { createAttendance, getAttendance, updateAttendance } from './api'

const EMPTY_FORM = {
  employee: '',
  date: '',
  time_in: '',
  time_out: '',
}

// datetime-local inputs need "YYYY-MM-DDTHH:mm"; the API returns full ISO
// timestamps with timezone offset, so trim to what the input understands.
function toInputValue(isoString) {
  if (!isoString) return ''
  return isoString.slice(0, 16)
}

export default function AttendanceFormPage() {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const { isAdmin } = useAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState(EMPTY_FORM)
  const [employees, setEmployees] = useState([])
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    listEmployees().then(setEmployees).catch(() => {})
  }, [])

  useEffect(() => {
    if (isEdit) {
      getAttendance(id).then((rec) =>
        setForm({
          employee: rec.employee,
          date: rec.date,
          time_in: toInputValue(rec.time_in),
          time_out: toInputValue(rec.time_out),
        })
      )
    }
  }, [id, isEdit])

  if (!isAdmin) {
    return <Navigate to="/attendance" replace />
  }

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    const payload = {
      employee: form.employee,
      date: form.date,
      time_in: form.time_in || null,
      time_out: form.time_out || null,
    }
    try {
      if (isEdit) {
        await updateAttendance(id, payload)
      } else {
        await createAttendance(payload)
      }
      navigate('/attendance')
    } catch {
      setError('Failed to save attendance record. Check the fields and try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div>
      <h1 className="text-xl font-semibold text-gray-900 mb-4">
        {isEdit ? 'Edit Attendance Record' : 'Add Attendance Record'}
      </h1>

      {error && (
        <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded px-3 py-2">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 grid grid-cols-2 gap-4 max-w-2xl">
        <div className="col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">Employee</label>
          <select
            name="employee"
            value={form.employee}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded px-3 py-2"
          >
            <option value="">Select employee</option>
            {employees.map((emp) => (
              <option key={emp.id} value={emp.id}>
                {emp.employee_number} - {emp.full_name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded px-3 py-2"
          />
        </div>

        <div />

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Time In</label>
          <input
            type="datetime-local"
            name="time_in"
            value={form.time_in}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Time Out</label>
          <input
            type="datetime-local"
            name="time_out"
            value={form.time_out}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2"
          />
        </div>

        <div className="col-span-2 flex gap-3 mt-2">
          <button
            type="submit"
            disabled={submitting}
            className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-sm font-medium rounded px-4 py-2"
          >
            {submitting ? 'Saving...' : 'Save'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/attendance')}
            className="text-sm font-medium text-gray-600 border border-gray-300 rounded px-4 py-2"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}
