export type ApiJsonBodyResult =
  { ok: true; data: unknown } | { ok: false; status: number; error: string }

type ApiJsonBodyErrors = {
  contentType?: string
  requestTooLarge?: string
  invalidRequest?: string
  invalidJson?: string
}

export function jsonNoStore(body: unknown, status = 200): Response {
  return Response.json(body, {
    status,
    headers: { 'Cache-Control': 'no-store' },
  })
}

export function getApiErrorCode(error: unknown): string {
  if (typeof error === 'object' && error !== null) {
    const name = 'name' in error && typeof error.name === 'string' ? error.name : undefined
    const code =
      'code' in error && (typeof error.code === 'string' || typeof error.code === 'number')
        ? String(error.code)
        : undefined
    if (name && code) return `${name} (${code})`
    if (name) return name
    if (code) return code
  }
  return 'UNKNOWN'
}

export async function readApiJsonBody(
  request: Request,
  maxLength: number,
  errors: ApiJsonBodyErrors = {},
): Promise<ApiJsonBodyResult> {
  const contentType = request.headers.get('content-type')?.split(';', 1)[0].trim().toLowerCase()
  if (contentType !== 'application/json') {
    return {
      ok: false,
      status: 415,
      error: errors.contentType ?? 'invalid_content_type',
    }
  }

  const contentLength = Number(request.headers.get('content-length') ?? 0)
  if (contentLength > maxLength) {
    return {
      ok: false,
      status: 413,
      error: errors.requestTooLarge ?? 'request_too_large',
    }
  }

  const reader = request.body?.getReader()
  if (!reader) {
    return {
      ok: false,
      status: 400,
      error: errors.invalidRequest ?? 'invalid_request',
    }
  }

  const chunks: Uint8Array[] = []
  let totalLength = 0
  while (true) {
    const { done, value } = await reader.read()
    if (done) break
    totalLength += value.byteLength
    if (totalLength > maxLength) {
      return {
        ok: false,
        status: 413,
        error: errors.requestTooLarge ?? 'request_too_large',
      }
    }
    chunks.push(value)
  }

  const bodyBytes = new Uint8Array(totalLength)
  let offset = 0
  for (const chunk of chunks) {
    bodyBytes.set(chunk, offset)
    offset += chunk.byteLength
  }

  let bodyText: string
  try {
    bodyText = new TextDecoder('utf-8', { fatal: true }).decode(bodyBytes)
  } catch {
    return {
      ok: false,
      status: 400,
      error: errors.invalidJson ?? 'invalid_json',
    }
  }

  try {
    return { ok: true, data: JSON.parse(bodyText) as unknown }
  } catch {
    return {
      ok: false,
      status: 400,
      error: errors.invalidJson ?? 'invalid_json',
    }
  }
}
