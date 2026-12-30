'use client'
import { useCallback, useEffect, useState } from 'react'
import { api, ApiError } from './api'
import { Field, type FieldDef, type Value } from './Field'
import { useLeaveGuard } from './useLeaveGuard'

type Item = Record<string, Value> & { id?: number }
type Props = {
  path: 'banners' | 'products'; title: string; intro: string; noun: string
  fieldsFor: (i: Item) => FieldDef[]; blank: Item
  /** Without a nameKey, rows are numbered and get a Visible/Hidden switch, and rows are hidden rather than deleted. */
  nameKey?: string; note?: (i: Item) => string; only?: (i: Item) => boolean; aside?: React.ReactNode
}

/** List and form for one CMS collection. */
export function Collection({ path, title, intro, noun, nameKey, fieldsFor, blank, note, only = () => true, aside }: Props) {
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
  // Order and visibility are saved at once and leave other unsaved changes alone.
  async function move(from: number, by: 1 | -1) {
    const next = [...shown]
    next.splice(from + by, 0, ...next.splice(from, 1))
    quick(async () => setItems(await api<Item[]>(`${path}/order`, 'PUT', next.map((i) => i.id))), 'Order saved.')
  }
  function toggle({ id, ...body }: Item) {
    const published = !body.published
    quick(async () => {
      await api(`${path}/${id}`, 'PUT', { ...body, published })
      setDraft((d) => (d?.id === id ? { ...d, published } : d))
      await load()
    }, published ? 'Now visible on the site.' : 'Now hidden from the site.')
  }
  async function quick(action: () => Promise<void>, done: string) {
    setBusy(true); setError(undefined)
    try { await action(); setStatus(done) } catch (e) { setError(e as ApiError) }
    setBusy(false)
  }
  const shown = (items ?? []).filter(only)
  const nameOf = (i: Item) => (nameKey ? String(i[nameKey]) : `Slide ${shown.findIndex((s) => s.id === i.id) + 1}`)
  const remove = () => {
    if (!draft || !confirm(`Delete "${nameOf(draft)}"? This cannot be undone.`)) return
    run(async () => { await api(`${path}/${draft.id}`, 'DELETE'); return undefined }, 'Deleted.')
  }

  const list = (
    <ul>{shown.map((i, n) => (
      <li key={i.id}>
        <button className="row" aria-pressed={i.id === draft?.id} onClick={() => open(i)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {i.image || i.mobileImage ? <img src={String(i.image || i.mobileImage)} alt="" /> : <span className="noimg" />}
          <span><b>{nameOf(i)}</b>{note && <small>{[note(i), !i.published && 'Hidden'].filter(Boolean).join(' · ')}</small>}</span>
        </button>
        {!nameKey && <button className={i.published ? 'toggle on' : 'toggle'} aria-label={`${nameOf(i)}: ${i.published ? 'Visible' : 'Hidden'}`} disabled={busy} onClick={() => toggle(i)}>{i.published ? 'Visible' : 'Hidden'}</button>}
        {shown.length > 1 && (
          <span className="move">
            <button aria-label={`Move ${nameOf(i)} up`} disabled={busy || n === 0} onClick={() => move(n, -1)}>↑</button>
            <button aria-label={`Move ${nameOf(i)} down`} disabled={busy || n === shown.length - 1} onClick={() => move(n, 1)}>↓</button>
          </span>
        )}
      </li>
    ))}</ul>
  )

  return (
    <>
      <div className="title"><div><h1>{title}</h1><p>{intro}</p></div><button onClick={() => open(blank)}>Add {noun}</button></div>
      <div className="columns">
        <div className="list">
          {aside}
          {shown.length > 0 && list}
          {!items && !error && <p className="hint" role="status">Loading. The first load can take a minute while the server starts.</p>}
          {items && shown.length === 0 && <p className="hint">Nothing here yet. Add your first {noun}.</p>}
        </div>
        <div>
          {draft ? (
            <form onSubmit={save} key={draft.id ?? 'new'}>
              {fieldsFor(draft).map((f) => (
                <Field key={f.key} def={f} value={draft[f.key]} error={error?.fields[f.key]}
                  onChange={(v) => { setDraft((d) => d && { ...d, [f.key]: v, ...(['image', 'desktopImage'].includes(f.key) && { imageAlt: '' }) }); setDirty(true); setStatus('') }} />
              ))}
              <div className="bar">
                <button disabled={busy || !dirty}>Save</button>
                {draft.id && nameKey && <button type="button" className="plain" disabled={busy} onClick={remove}>Delete</button>}
                <span role="status">{status}</span>{error && <span role="alert" className="error">{error.message}</span>}
              </div>
            </form>
          ) : <p className="hint" role="status">{error?.message || status || `Select a ${noun} to edit it.`}</p>}
        </div>
      </div>
    </>
  )
}
