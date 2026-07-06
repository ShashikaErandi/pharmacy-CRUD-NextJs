'use client'

import Badge from './ui/Badge'
import Button from './ui/Button'
import { Medicine } from '@/lib/types'

interface Props {
  medicines: Medicine[]
  loading: boolean
  onEdit: (medicine: Medicine) => void
  onDelete: (medicine: Medicine) => void
}

export default function MedicineTable({ medicines, loading, onEdit, onDelete }: Props) {
  if (loading) {
    return <p className="py-10 text-center text-sm text-zinc-500">Loading medicines…</p>
  }

  if (medicines.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-zinc-300 py-14 text-center">
        <p className="text-sm font-medium text-zinc-700">No medicines yet</p>
        <p className="mt-1 text-sm text-zinc-500">
          Add your first medicine or adjust your search filters.
        </p>
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-xl border border-zinc-200">
      <table className="min-w-full divide-y divide-zinc-200 text-sm">
        <thead className="bg-zinc-50">
          <tr className="text-left text-xs font-semibold uppercase tracking-wide text-zinc-500">
            <th className="px-4 py-3">Name</th>
            <th className="px-4 py-3">Category</th>
            <th className="px-4 py-3">Batch #</th>
            <th className="px-4 py-3">Qty</th>
            <th className="px-4 py-3">Unit price</th>
            <th className="px-4 py-3">Expiry</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-100 bg-white">
          {medicines.map((m) => (
            <tr key={m.id} className="hover:bg-zinc-50">
              <td className="px-4 py-3">
                <div className="font-medium text-zinc-900">{m.name}</div>
                {m.generic_name && (
                  <div className="text-xs text-zinc-500">{m.generic_name}</div>
                )}
              </td>
              <td className="px-4 py-3 text-zinc-600">{m.category}</td>
              <td className="px-4 py-3 text-zinc-600">{m.batch_number}</td>
              <td className="px-4 py-3 text-zinc-600">{m.quantity}</td>
              <td className="px-4 py-3 text-zinc-600">Rs. {Number(m.unit_price).toFixed(2)}</td>
              <td className="px-4 py-3 text-zinc-600">{m.expiry_date}</td>
              <td className="px-4 py-3">
                <div className="flex flex-wrap gap-1">
                  {m.is_expired && <Badge tone="danger">Expired</Badge>}
                  {m.is_low_stock && !m.is_expired && <Badge tone="warning">Low stock</Badge>}
                  {!m.is_expired && !m.is_low_stock && <Badge tone="success">OK</Badge>}
                </div>
              </td>
              <td className="px-4 py-3">
                <div className="flex justify-end gap-2">
                  <Button variant="secondary" onClick={() => onEdit(m)}>
                    Edit
                  </Button>
                  <Button variant="danger" onClick={() => onDelete(m)}>
                    Delete
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
