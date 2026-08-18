import api from '../../services/api'

export function listAttendance() {
  return api.get('/attendance/').then((res) => res.data)
}

export function getAttendance(id) {
  return api.get(`/attendance/${id}/`).then((res) => res.data)
}

export function createAttendance(data) {
  return api.post('/attendance/', data).then((res) => res.data)
}

export function updateAttendance(id, data) {
  return api.patch(`/attendance/${id}/`, data).then((res) => res.data)
}
