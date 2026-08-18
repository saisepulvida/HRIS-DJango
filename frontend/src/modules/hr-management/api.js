import api from '../../services/api'

export function listEmployees() {
  return api.get('/hr-management/employees/').then((res) => res.data)
}

export function getEmployee(id) {
  return api.get(`/hr-management/employees/${id}/`).then((res) => res.data)
}

export function createEmployee(data) {
  return api.post('/hr-management/employees/', data).then((res) => res.data)
}

export function updateEmployee(id, data) {
  return api.patch(`/hr-management/employees/${id}/`, data).then((res) => res.data)
}

export function listDepartments() {
  return api.get('/hr-management/departments/').then((res) => res.data)
}
