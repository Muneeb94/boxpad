const BASE_URL = 'https://dummyjson.com'

export class ApiError extends Error {
  status?: number

  constructor(message: string, status?: number) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

export async function apiGet<T>(path: string, signal?: AbortSignal): Promise<T> {
  let res: Response
  try {
    res = await fetch(`${BASE_URL}${path}`, { signal })
  } catch (cause) {
    if (cause instanceof DOMException && cause.name === 'AbortError') throw cause
    throw new ApiError('Network request failed — check your connection.')
  }

  if (!res.ok) {
    throw new ApiError(`Request to ${path} failed (${res.status}).`, res.status)
  }

  return (await res.json()) as T
}
