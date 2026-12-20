// Small fetch wrapper for the INVESCOM API. Throws ApiError with the server's field errors when present.

export class ApiError extends Error {
  constructor(message, { status, code, errors } = {}) {
    super(message)
    this.status = status
    this.code = code
    this.errors = errors || {}
  }
}

export async function api(path, { method = 'GET', body } = {}) {
  let res
  try {
    res = await fetch(`/api${path}`, {
      method,
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new ApiError('We could not reach the server. Check your connection and try again.', { code: 'network' })
  }

  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    throw new ApiError(data.message || 'Something went wrong. Please try again.', {
      status: res.status,
      code: data.error,
      errors: data.errors,
    })
  }
  return data
}
