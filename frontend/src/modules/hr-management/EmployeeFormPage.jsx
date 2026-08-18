import { useEffect, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../../auth/AuthContext'
import { createEmployee, getEmployee, listDepartments, updateEmployee } from './api'

const EMPTY_FORM = {
  employee_number: '',
  first_name: '',
  middle_name: '',
  last_name: '',
  suffix: '',
  date_of_birth: '',
  gender: '',
  contact_number: '',
  email: '',
  address: '',
  department: '',
  position: '',
  employment_status: 'ACTIVE',
  date_hired: '',
}

export default function EmployeeFormPage() {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const { isAdmin } = useAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState(EMPTY_FORM)
  const [departments, setDepartments] = useState([])
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    listDepartments().then(setDepartments).catch(() => {})
  }, [])

  useEffect(() => {
    if (isEdit) {
      getEmployee(id).then((emp) =>
        setForm({ ...EMPTY_FORM, ...emp, department: emp.department ?? '' })
      )
    }
  }, [id, isEdit])

  if (!isAdmin) {
    return <Navigate to="/hr-management" replace />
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
      ...form,
      department: form.department || null,
      date_of_birth: form.date_of_birth || null,
      date_hired: form.date_hired || null,
    }
    try {
      if (isEdit) {
        await updateEmployee(id, payload)
      } else {
        await createEmployee(payload)
      }
      navigate('/hr-management')
    } catch {
      setError('Failed to save employee. Check the fields and try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div>
      <h1 className="text-xl font-semibold text-gray-900 mb-4">
        {isEdit ? 'Edit Employee' : 'Add Employee'}
      </h1>

      {error && (
        <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded px-3 py-2">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 grid grid-cols-2 gap-4">
        <Field label="Employee Number" name="employee_number" value={form.employee_number} onChange={handleChange} required />
        <Field label="First Name" name="first_name" value={form.first_name} onChange={handleChange} required />
        <Field label="Middle Name" name="middle_name" value={form.middle_name} onChange={handleChange} />
        <Field label="Last Name" name="last_name" value={form.last_name} onChange={handleChange} required />
        <Field label="Suffix" name="suffix" value={form.suffix} onChange={handleChange} />
        <Field label="Date of Birth" name="date_of_birth" type="date" value={form.date_of_birth || ''} onChange={handleChange} />

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
          <select name="gender" value={form.gender} onChange={handleChange} className="w-full border border-gray-300 rounded px-3 py-2">
            <option value="">—</option>
            <option value="MALE">Male</option>
            <option value="FEMALE">Female</option>
            <option value="OTHER">Other</option>
          </select>
        </div>

        <Field label="Contact Number" name="contact_number" value={form.contact_number} onChange={handleChange} />
        <Field label="Email" name="email" type="email" value={form.email} onChange={handleChange} />
        <Field label="Address" name="address" value={form.address} onChange={handleChange} />

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
          <select name="department" value={form.department} onChange={handleChange} className="w-full border border-gray-300 rounded px-3 py-2">
            <option value="">—</option>
            {departments.map((d) => (
              <option key={d.id} value={d.id}>{d.name}</option>
            ))}
          </select>
        </div>

        <Field label="Position" name="position" value={form.position} onChange={handleChange} />

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Employment Status</label>
          <select name="employment_status" value={form.employment_status} onChange={handleChange} className="w-full border border-gray-300 rounded px-3 py-2">
            <option value="ACTIVE">Active</option>
            <option value="INACTIVE">Inactive</option>
            <option value="RESIGNED">Resigned</option>
            <option value="TERMINATED">Terminated</option>
          </select>
        </div>

        <Field label="Date Hired" name="date_hired" type="date" value={form.date_hired || ''} onChange={handleChange} />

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
            onClick={() => navigate('/hr-management')}
            className="text-sm font-medium text-gray-600 border border-gray-300 rounded px-4 py-2"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

function Field({ label, name, type = 'text', value, onChange, required = false }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full border border-gray-300 rounded px-3 py-2"
      />
    </div>
  )
}
