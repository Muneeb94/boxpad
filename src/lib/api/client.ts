const BASE_URL = 'https://dummyjson.com'
const MAX_ATTEMPTS = 3
const BACKOFF_MS = [400, 1200]

export class ApiError extends Error {
  status?: number

  constructor(message: string, status?: number) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

const isAbort = (e: unknown) => e instanceof DOMException && e.name === 'AbortError'

function delay(ms: number, signal?: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    const timer = setTimeout(resolve, ms)
    signal?.addEventListener(
      'abort',
      () => {
        clearTimeout(timer)
        reject(new DOMException('Aborted', 'AbortError'))
      },
      { once: true },
    )
  })
}

async function attempt<T>(path: string, signal?: AbortSignal): Promise<T> {
  let res: Response
  try {
    res = await fetch(`${BASE_URL}${path}`, { signal })
  } catch (cause) {
    if (isAbort(cause)) throw cause
    throw new ApiError('Network request failed — check your connection.')
  }

  if (!res.ok) {
    throw new ApiError(`Request to ${path} failed (${res.status}).`, res.status)
  }

  return (await res.json()) as T
}

function isRetryable(error: unknown) {
  if (!(error instanceof ApiError)) return false
  return error.status === undefined || error.status >= 500 || error.status === 429
}

export async function apiGet<T>(path: string, signal?: AbortSignal): Promise<T> {
  let lastError: unknown

  for (let i = 0; i < MAX_ATTEMPTS; i++) {
    try {
      return await attempt<T>(path, signal)
    } catch (error) {
      if (isAbort(error)) throw error
      lastError = error
      if (i === MAX_ATTEMPTS - 1 || !isRetryable(error)) break
      await delay(BACKOFF_MS[i], signal)
    }
  }

  throw lastError
}
