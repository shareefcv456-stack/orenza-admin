'use client'
import { useCallback, useEffect, useState } from 'react'
import { api, ApiError } from './api'
import { Field, type FieldDef, type Value } from './Field'
import { useLeaveGuard } from './useLeaveGuard'

type Item = Record<string, Value> & { id?: number }
type Props = {
  path: 'banners' | 'products'; title: string; intro: string; noun: string; nameKey: string
  fieldsFor: (i: Item) => FieldDef[]; blank: Item; note: (i: Item) => string
  /** The first group is the main list. Later groups are fixed page sections: folded away, and never deleted. */
  groupKey?: string; groups?: [string, string][]; aside?: React.ReactNode
}

/** List and form for one CMS collection. */
export function Collection({ path, title, intro, noun, nameKey, fieldsFor, blank, note, groupKey, groups = [['', '']], aside }: Props) {
  const [items, setItems] = useState<Item[]>()
  const [draft, setDraft] = useState<Item>()
  const [dirty, setDirty] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<ApiError>()
  const [status, setStatus] = useState('')
  useLeaveGuard(dirty)

  const load = useCallback(() => api<Item[]>(`${path}?all=1`).then(setItems, setError), [path])
  useEffect(() => { load() }, [load])

  function open(item?: Item) {
    if (dirty && !confirm('Discard your unsaved changes?')) return
    setDraft(item); setDirty(false); setError(undefined); setStatus('')
  }
  async function run(action: () => Promise<Item | undefined>, done: string) {
    setBusy(true); setError(undefined); setStatus('')
    try {
      setDraft(await action())
      setDirty(false)
      setStatus(done)
      await load()
    } catch (e) {
      setError(e as ApiError)
      const first = Object.keys((e as ApiError).fields)[0]
      if (first) document.getElementById(first)?.focus()
    }
    setBusy(false)
  }
  const save = (e: React.FormEvent) => {
    e.preventDefault()
    if (!draft) return
    const { id, ...body } = draft
    run(() => api<Item>(id ? `${path}/${id}` : path, id ? 'PUT' : 'POST', body), 'Saved. The site shows it within a minute.')
  }
  // Order is saved at once and leaves an open draft alone.
  async function move(group: Item[], from: number, by: 1 | -1) {
    const next = [...group]
    next.splice(from + by, 0, ...next.splice(from, 1))
    const ids = groups.flatMap(([g]) => (group === shown.get(g) ? next : shown.get(g)!)).map((i) => i.id)
    setBusy(true)
    try { setItems(await api<Item[]>(`${path}/order`, 'PUT', ids)); setStatus('Order saved.') } catch (e) { setError(e as ApiError) }
    setBusy(false)
  }
  const shown = new Map(groups.map(([g]) => [g, (items ?? []).filter((i) => !groupKey || i[groupKey] === g)]))
  const remove = () => {
    if (!draft || !confirm(`Delete "${draft[nameKey]}"? This cannot be undone.`)) return
    run(async () => { await api(`${path}/${draft.id}`, 'DELETE'); return undefined }, 'Deleted.')
  }

  const sections = groups.map(([g, label]) => {
    const group = shown.get(g)!
    return group.length > 0 && (
      <section key={g}>
        {label && <h2>{label}</h2>}
        <ul>{group.map((i, n) => (
          <li key={i.id}>
            <button className="row" aria-pressed={i.id === draft?.id} onClick={() => open(i)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {i.image ? <img src={String(i.image)} alt="" /> : <span className="noimg" />}
              <span><b>{String(i[nameKey])}</b><small>{[note(i), !i.published && 'Hidden'].filter(Boolean).join(' · ')}</small></span>
            </button>
            {group.length > 1 && (
              <span className="move">
                <button aria-label={`Move ${i[nameKey]} up`} disabled={busy || n === 0} onClick={() => move(group, n, -1)}>↑</button>
                <button aria-label={`Move ${i[nameKey]} down`} disabled={busy || n === group.length - 1} onClick={() => move(group, n, 1)}>↓</button>
              </span>
            )}
          </li>
        ))}</ul>
      </section>
    )
  })

  return (
    <>
      <div className="title"><div><h1>{title}</h1><p>{intro}</p></div><button onClick={() => open(blank)}>Add {noun}</button></div>
      <div className="columns">
        <div className="list">
          {aside}
          {sections[0]}
          {!items && !error && <p className="hint" role="status">Loading. The first load can take a minute while the server starts.</p>}
          {items?.length === 0 && <p className="hint">Nothing here yet. Add your first {noun}.</p>}
          {sections.length > 1 && <details><summary>Other page sections</summary>{sections.slice(1)}</details>}
        </div>
        <div>
          {draft ? (
            <form onSubmit={save} key={draft.id ?? 'new'}>
              {fieldsFor(draft).map((f) => (
                <Field key={f.key} def={f} value={draft[f.key]} error={error?.fields[f.key]}
                  onChange={(v) => { setDraft((d) => d && { ...d, [f.key]: v, ...(f.type === 'image' && { imageAlt: '' }) }); setDirty(true); setStatus('') }} />
              ))}
              <div className="bar">
                <button disabled={busy || !dirty}>Save</button>
                {draft.id && !(groupKey && draft[groupKey] !== groups[0][0]) && <button type="button" className="plain" disabled={busy} onClick={remove}>Delete</button>}
                <span role="status">{status}</span>{error && <span role="alert" className="error">{error.message}</span>}
              </div>
            </form>
          ) : <p className="hint" role="status">{error?.message || status || `Select a ${noun} to edit it.`}</p>}
        </div>
      </div>
    </>
  )
}
