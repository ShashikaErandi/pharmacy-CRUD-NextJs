'use client'

import { useEffect, useState, useCallback } from 'react'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Modal from '@/components/Modal'
import MedicineForm from '@/components/MedicineForm'
import MedicineTable from '@/components/MedicineTable'
import { createMedicine, deleteMedicine, fetchMedicines, updateMedicine } from '@/lib/api'
import { CATEGORIES, Medicine, MedicineInput } from '@/lib/types'

export default function Page() {
  const [medicines, setMedicines] = useState<Medicine[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Medicine | null>(null)

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const res = await fetchMedicines({ search, category })
      setMedicines(res.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }, [search, category])

  useEffect(() => {
    const t = setTimeout(load, 300) // debounce search
    return () => clearTimeout(t)
  }, [load])

  function openCreate() {
    setEditing(null)
    setModalOpen(true)
  }

  function openEdit(medicine: Medicine) {
    setEditing(medicine)
    setModalOpen(true)
  }

  async function handleSubmit(data: MedicineInput) {
    if (editing) {
      await updateMedicine(editing.id, data)
    } else {
      await createMedicine(data)
    }
    setModalOpen(false)
    await load()
  }

  async function handleDelete(medicine: Medicine) {
    if (!confirm(`Delete ${medicine.name}? This can't be undone.`)) return
    await deleteMedicine(medicine.id)
    await load()
  }

  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <header className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">MediStock</h1>
          <p className="text-sm text-zinc-500">Pharmacy inventory — practice CRUD app</p>
        </div>
        <Button onClick={openCreate}>+ Add medicine</Button>
      </header>

      <div className="mb-4 flex flex-wrap gap-3">
        <div className="w-full max-w-xs">
          <Input
            placeholder="Search name, generic name, batch #…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select
          className="rounded-xl border border-zinc-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <MedicineTable
        medicines={medicines}
        loading={loading}
        onEdit={openEdit}
        onDelete={handleDelete}
      />

      {modalOpen && (
        <Modal
          title={editing ? 'Edit medicine' : 'Add medicine'}
          onClose={() => setModalOpen(false)}
        >
          <MedicineForm
            initial={editing}
            onSubmit={handleSubmit}
            onCancel={() => setModalOpen(false)}
          />
        </Modal>
      )}
    </main>
  )
}
