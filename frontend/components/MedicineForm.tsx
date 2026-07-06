'use client'

import { FormEvent, useEffect, useState } from 'react'
import Button from './ui/Button'
import Input from './ui/Input'
import { CATEGORIES, Medicine, MedicineInput } from '@/lib/types'

interface Props {
  initial?: Medicine | null
  onSubmit: (data: MedicineInput) => Promise<void>
  onCancel: () => void
}

const emptyForm: MedicineInput = {
  name: '',
  generic_name: '',
  category: CATEGORIES[0],
  manufacturer: '',
  batch_number: '',
  quantity: 0,
  unit_price: 0,
  expiry_date: '',
  description: '',
}

export default function MedicineForm({ initial, onSubmit, onCancel }: Props) {
  const [form, setForm] = useState<MedicineInput>(emptyForm)
  const [errors, setErrors] = useState<Record<string, string[]>>({})
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (initial) {
      const { id, is_expired, is_low_stock, created_at, updated_at, ...rest } = initial
      setForm({ ...rest, expiry_date: initial.expiry_date?.slice(0, 10) })
    } else {
      setForm(emptyForm)
    }
  }, [initial])

  function update<K extends keyof MedicineInput>(key: K, value: MedicineInput[K]) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setSaving(true)
    setErrors({})
    try {
      await onSubmit(form)
    } catch (err: any) {
      if (err?.response?.status === 422) {
        setErrors(err.response.data.errors ?? {})
      } else {
        alert('Something went wrong. Check the console for details.')
        console.error(err)
      }
    } finally {
      setSaving(false)
    }
  }

  const fieldError = (key: string) => errors[key]?.[0]

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <Field label="Name" error={fieldError('name')}>
          <Input value={form.name} onChange={(e) => update('name', e.target.value)} required />
        </Field>
        <Field label="Generic name" error={fieldError('generic_name')}>
          <Input
            value={form.generic_name ?? ''}
            onChange={(e) => update('generic_name', e.target.value)}
          />
        </Field>

        <Field label="Category" error={fieldError('category')}>
          <select
            className="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
            value={form.category}
            onChange={(e) => update('category', e.target.value)}
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Manufacturer" error={fieldError('manufacturer')}>
          <Input
            value={form.manufacturer ?? ''}
            onChange={(e) => update('manufacturer', e.target.value)}
          />
        </Field>

        <Field label="Batch number" error={fieldError('batch_number')}>
          <Input
            value={form.batch_number}
            onChange={(e) => update('batch_number', e.target.value)}
            required
          />
        </Field>
        <Field label="Expiry date" error={fieldError('expiry_date')}>
          <Input
            type="date"
            value={form.expiry_date}
            onChange={(e) => update('expiry_date', e.target.value)}
            required
          />
        </Field>

        <Field label="Quantity" error={fieldError('quantity')}>
          <Input
            type="number"
            min={0}
            value={form.quantity}
            onChange={(e) => update('quantity', Number(e.target.value))}
            required
          />
        </Field>
        <Field label="Unit price" error={fieldError('unit_price')}>
          <Input
            type="number"
            step="0.01"
            min={0}
            value={form.unit_price}
            onChange={(e) => update('unit_price', Number(e.target.value))}
            required
          />
        </Field>
      </div>

      <Field label="Description" error={fieldError('description')}>
        <textarea
          className="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
          rows={3}
          value={form.description ?? ''}
          onChange={(e) => update('description', e.target.value)}
        />
      </Field>

      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={saving}>
          {saving ? 'Saving…' : initial ? 'Save changes' : 'Add medicine'}
        </Button>
      </div>
    </form>
  )
}

function Field({
  label,
  error,
  children,
}: {
  label: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-zinc-700">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  )
}
