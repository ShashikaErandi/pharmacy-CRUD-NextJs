import axios from 'axios'
import type { Medicine, MedicineInput, Paginated } from './types'

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? 'http://127.0.0.1:8000/api',
  headers: { 'Content-Type': 'application/json' },
})

export const fetchMedicines = (params: { search?: string; category?: string } = {}) =>
  api.get<Paginated<Medicine>>('/medicines', { params }).then((r) => r.data)

export const fetchMedicine = (id: number) =>
  api.get<Medicine>(`/medicines/${id}`).then((r) => r.data)

export const createMedicine = (data: MedicineInput) =>
  api.post<Medicine>('/medicines', data).then((r) => r.data)

export const updateMedicine = (id: number, data: MedicineInput) =>
  api.put<Medicine>(`/medicines/${id}`, data).then((r) => r.data)

export const deleteMedicine = (id: number) =>
  api.delete(`/medicines/${id}`).then((r) => r.data)

export default api
