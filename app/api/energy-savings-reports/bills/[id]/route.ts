import { GridFSBucket, ObjectId } from 'mongodb'
import { withApiLogging } from '@/lib/apiLogging'
import { getDatabase } from '@/lib/auth/database'
import { getSessionToken, getSessionUser } from '@/lib/auth/session'
import { COLLECTIONS } from '@/lib/auth/collections'

export const runtime = 'nodejs'

const BILL_BUCKET_NAME = COLLECTIONS.reportBills
const contentTypeExtensions: Record<string, string> = {
  'application/pdf': 'pdf',
  'image/jpeg': 'jpg',
  'image/png': 'png',
}

function jsonResponse(body: unknown, status: number): Response {
  return Response.json(body, {
    status,
    headers: { 'Cache-Control': 'no-store' },
  })
}

function getErrorCode(error: unknown): string {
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

async function getBill(request: Request): Promise<Response> {
  const token = await getSessionToken()
  if (!token) return jsonResponse({ error: 'unauthorized' }, 401)

  try {
    const user = await getSessionUser(token)
    if (!user) return jsonResponse({ error: 'unauthorized' }, 401)
    if (user.role !== 'admin' && user.role !== 'operator') {
      return jsonResponse({ error: 'forbidden' }, 403)
    }

    const id = new URL(request.url).pathname.split('/').pop() ?? ''
    if (!/^[a-f\d]{24}$/i.test(id)) {
      return jsonResponse({ error: 'invalid_bill_id' }, 400)
    }

    const billId = new ObjectId(id)
    const database = await getDatabase()
    const bucket = new GridFSBucket(database, { bucketName: BILL_BUCKET_NAME })
    const file = await bucket.find({ _id: billId }).next()
    if (!file) return jsonResponse({ error: 'bill_not_found' }, 404)

    const storedContentType = file.metadata?.contentType
    const contentType = typeof storedContentType === 'string' ? storedContentType : ''
    const extension = contentTypeExtensions[contentType]
    if (!extension) return jsonResponse({ error: 'unsupported_bill_type' }, 415)

    const stream = bucket.openDownloadStream(billId)
    const iterator = stream[Symbol.asyncIterator]()
    const responseBody = new ReadableStream<Uint8Array>({
      async pull(controller) {
        try {
          const { done, value } = await iterator.next()
          if (done) {
            controller.close()
          } else if (Buffer.isBuffer(value)) {
            controller.enqueue(new Uint8Array(value))
          } else {
            controller.error(new Error('Unexpected non-buffer data in stored bill.'))
          }
        } catch (error) {
          controller.error(error)
        }
      },
      cancel(reason) {
        stream.destroy(reason instanceof Error ? reason : undefined)
      },
    })

    return new Response(responseBody, {
      headers: {
        'Cache-Control': 'private, no-store',
        'Content-Disposition': `attachment; filename="energy-bill-${id}.${extension}"`,
        'Content-Type': contentType,
        'X-Content-Type-Options': 'nosniff',
      },
    })
  } catch (error) {
    console.error('Energy report bill download failed.', getErrorCode(error))
    return jsonResponse({ error: 'service_unavailable' }, 503)
  }
}

export const GET = withApiLogging(getBill)
