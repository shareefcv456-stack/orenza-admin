'use client'
import { Collection } from '@/components/Collection'
import type { FieldDef } from '@/components/Field'

const fields: FieldDef[] = [
  { key: 'name', label: 'Name', type: 'line' },
  { key: 'category', label: 'Category', type: 'line', suggest: ['Frozen', 'Roasted'], hint: 'Each category becomes a filter on the Products page' },
  { key: 'packSize', label: 'Pack size', type: 'line', hint: 'For example 500 g' },
  { key: 'summary', label: 'Description', type: 'text' },
  { key: 'image', label: 'Image', type: 'image', hint: 'Shown whole, never cropped. A PNG with a transparent background looks best. PNG, JPG or WebP, up to 8 MB' },
  { key: 'specs', label: 'Storage, allergens and other specs', type: 'text', hint: 'One per line, as Label: value' },
  { key: 'prepNotes', label: 'Prep notes', type: 'text', hint: 'One step per line' },
  { key: 'featured', label: 'Feature on Home', type: 'check' },
  { key: 'published', label: 'Show on the site', type: 'check' },
]

export default function Products() {
  return (
    <Collection path="products" noun="product" nameKey="name" title="Products" intro="Listed here in the order visitors see them."
      note={(p) => [p.packSize, p.category, p.featured && 'Featured'].filter(Boolean).join(' · ')}
      blank={{ name: '', category: '', summary: '', packSize: '', specs: '', prepNotes: '', image: '', imageAlt: '', featured: false, published: true }}
      fieldsFor={() => fields} />
  )
}
