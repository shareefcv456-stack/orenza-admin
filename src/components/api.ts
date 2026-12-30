export class ApiError extends Error {
  fields: Record<string, string>
  constructor(message: string, fields: Record<string, string> = {}) {
    super(message)
    this.fields = fields
  }
}

const wait = (ms: number) => new Promise((ok) => setTimeout(ok, ms))

export async function api<T>(path: string, method = 'GET', body?: unknown, tries = 10): Promise<T> {
  const res = await fetch(`/api/${path}`, {
    method,
    headers: body && !(body instanceof FormData) ? { 'content-type': 'application/json' } : undefined,
    body: body instanceof FormData ? body : body === undefined ? undefined : JSON.stringify(body),
  }).catch(() => { throw new ApiError('Could not reach the server. Your changes are still here; try again.') })
  // The backend is still starting. Reading again is safe; a save is never repeated.
  if (method === 'GET' && tries > 1 && [502, 503, 504].includes(res.status)) return wait(4000).then(() => api<T>(path, method, body, tries - 1))
  if (res.status === 401 && location.pathname !== '/login') location.assign('/login')
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new ApiError(data.error ?? 'The server had a problem. Your changes are still here; try again.', data.fields)
  return data
}
