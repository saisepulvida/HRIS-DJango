import { useEffect, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import { useAuth } from '../../auth/AuthContext'
import { listEmployees } from '../hr-management/api'
import { createAttendance, getAttendance, updateAttendance } from './api'

const EMPTY_FORM = {
  employee: '',
  date: null,
  time_in: null,
  time_out: null,
}

// "date" is a date-only string ("YYYY-MM-DD") from the API. Parsing it with
// `new Date(str)` treats it as UTC midnight, which can shift a day off in
// local time — so build the local Date from the parts instead.
function parseDateOnly(dateStr) {
  if (!dateStr) return null
  const [year, month, day] = dateStr.split('-').map(Number)
  return new Date(year, month - 1, day)
}

function formatDateOnly(date) {
  if (!date) return null
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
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
          date: parseDateOnly(rec.date),
          time_in: rec.time_in ? new Date(rec.time_in) : null,
          time_out: rec.time_out ? new Date(rec.time_out) : null,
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

  function handleDateChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (!form.employee || !form.date) {
      setError('Employee and Date are required.')
      return
    }

    setSubmitting(true)
    const payload = {
      employee: form.employee,
      date: formatDateOnly(form.date),
      time_in: form.time_in ? form.time_in.toISOString() : null,
      time_out: form.time_out ? form.time_out.toISOString() : null,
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
          <DatePicker
            selected={form.date}
            onChange={(date) => handleDateChange('date', date)}
            dateFormat="yyyy-MM-dd"
            placeholderText="YYYY-MM-DD"
            className="w-full border border-gray-300 rounded px-3 py-2"
            wrapperClassName="w-full"
         
          />
        </div>

        <div />

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Time In</label>
          <DatePicker
            selected={form.time_in}
            onChange={(date) => handleDateChange('time_in', date)}
            showTimeSelect
            timeIntervals={5}
            dateFormat="yyyy-MM-dd h:mm aa"
            placeholderText="YYYY-MM-DD h:mm AM/PM"
            className="w-full border border-gray-300 rounded px-3 py-2"
            wrapperClassName="w-full"
            isClearable
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Time Out</label>
          <DatePicker
            selected={form.time_out}
            onChange={(date) => handleDateChange('time_out', date)}
            showTimeSelect
            timeIntervals={5}
            dateFormat="yyyy-MM-dd h:mm aa"
            placeholderText="YYYY-MM-DD h:mm AM/PM"
            className="w-full border border-gray-300 rounded px-3 py-2"
            wrapperClassName="w-full"
            isClearable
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
