export interface Medicine {
  id: number
  name: string
  generic_name: string | null
  category: string
  manufacturer: string | null
  batch_number: string
  quantity: number
  unit_price: string | number
  expiry_date: string
  description: string | null
  is_expired: boolean
  is_low_stock: boolean
  created_at?: string
  updated_at?: string
}

export type MedicineInput = Omit<
  Medicine,
  'id' | 'is_expired' | 'is_low_stock' | 'created_at' | 'updated_at'
>

export interface Paginated<T> {
  data: T[]
  current_page: number
  last_page: number
  total: number
}

export const CATEGORIES = [
  'Painkiller',
  'Antibiotic',
  'Antiseptic',
  'Antihistamine',
  'Vitamin & Supplement',
  'Other',
] as const
