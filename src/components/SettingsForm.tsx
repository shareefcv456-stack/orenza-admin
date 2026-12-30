'use client'
import { useEffect, useState } from 'react'
import { api, ApiError } from './api'
import { Field, type FieldDef } from './Field'
import { useLeaveGuard } from './useLeaveGuard'

type Setting = FieldDef & { group: string; value: string }

/** Form for one group of the settings the API lists. */
export function SettingsForm({ group }: { group: string }) {
  const [fields, setFields] = useState<Setting[]>([])
  const [edits, setEdits] = useState<Record<string, string>>({})
  const [error, setError] = useState<ApiError>()
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)
  const dirty = Object.keys(edits).length > 0
  useLeaveGuard(dirty)
  useEffect(() => { api<Setting[]>('settings/fields').then((all) => setFields(all.filter((f) => f.group === group)), setError) }, [group])

  async function save(e: React.FormEvent) {
    e.preventDefault()
    setBusy(true); setError(undefined)
    try {
      const saved = await api<Record<string, string>>('settings', 'PUT', edits)
      setFields((all) => all.map((f) => ({ ...f, value: saved[f.key] })))
      setEdits({})
      setStatus('Saved. The site shows it within a minute.')
    } catch (err) {
      setError(err as ApiError)
      const first = Object.keys((err as ApiError).fields)[0]
      if (first) document.getElementById(first)?.focus()
    }
    setBusy(false)
  }
  return (
    <form onSubmit={save} className={`settings ${group === 'Slider' ? 'slider' : ''}`}>
      <fieldset disabled={busy}>{group === 'Slider' ? <legend>{group}</legend> : <legend className="sr-only">{group}</legend>}
          {fields.map((f) => (
            <Field key={f.key} def={f} value={f.type === 'check' ? (edits[f.key] ?? f.value) === 'true' : edits[f.key] ?? f.value} error={error?.fields[f.key]}
              onChange={(v) => { setEdits((all) => ({ ...all, [f.key]: String(v) })); setStatus('') }} />
          ))}
      </fieldset>
      <div className="bar"><button disabled={busy || !dirty}>Save changes</button><span role="status">{status}</span>{error && <span role="alert" className="error">{error.message}</span>}</div>
    </form>
  )
}
