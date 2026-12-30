'use client'
import { useState } from 'react'
import { api } from './api'

export type FieldDef = {
  key: string; label: string; type: 'line' | 'text' | 'image' | 'check' | 'number' | 'select'
  hint?: string; options?: [string, string][]; suggest?: string[]; min?: number; max?: number
}
export type Value = string | number | boolean
type Props = { def: FieldDef; value: Value; error?: string; onChange: (v: Value) => void }

export function Field({ def, value, error, onChange }: Props) {
  const { key: id, label, type, hint } = def
  const [busy, setBusy] = useState(false)
  const [uploadError, setUploadError] = useState('')
  const problem = error ?? uploadError
  const shared = { id, 'aria-invalid': !!problem, 'aria-describedby': `${id}-note` }

  async function pick(file?: File) {
    if (!file) return
    setBusy(true)
    setUploadError('')
    const form = new FormData()
    form.set('image', file)
    try {
      onChange((await api<{ url: string }>('uploads', 'POST', form)).url)
    } catch (e) {
      setUploadError((e as Error).message)
    }
    setBusy(false)
  }

  if (type === 'check')
    return <label className="check"><input type="checkbox" id={id} checked={!!value} onChange={(e) => onChange(e.target.checked)} /> {label}</label>

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {type === 'line' && <input {...shared} value={String(value)} list={def.suggest && `${id}-list`} onChange={(e) => onChange(e.target.value)} />}
      {def.suggest && <datalist id={`${id}-list`}>{def.suggest.map((s) => <option key={s} value={s} />)}</datalist>}
      {type === 'number' && <input {...shared} type="number" step="1" min={def.min} max={def.max} value={String(value)} onChange={(e) => onChange(e.target.value)} />}
      {type === 'text' && <textarea {...shared} value={String(value)} onChange={(e) => onChange(e.target.value)} />}
      {type === 'select' && <select {...shared} value={String(value)} onChange={(e) => onChange(e.target.value)}>{def.options?.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>}
      {type === 'image' && (
        <div className="image">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {value ? <img src={String(value)} alt="Current image" /> : <span>No image</span>}
          <div>
            <input {...shared} type="file" accept="image/png,image/jpeg,image/webp" disabled={busy} onChange={(e) => pick(e.target.files?.[0])} />
            {busy && <p role="status">Uploading</p>}
            {value && <button type="button" className="plain" onClick={() => onChange('')}>Remove image</button>}
          </div>
        </div>
      )}
      <p id={`${id}-note`} className={problem ? 'error' : 'hint'}>{problem || hint}</p>
    </div>
  )
}
