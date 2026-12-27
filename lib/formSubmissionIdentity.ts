import { createHash } from 'node:crypto'
import type { Db, Document, ObjectId } from 'mongodb'
import { COLLECTIONS } from '@/lib/auth/collections'
import { normalizeIndianMobileNumber } from '@/lib/validation/contact'

type IdentityField = 'email' | 'phone' | 'name'
type SubmissionIdentity = Partial<Record<IdentityField, unknown>> & {
  newsletterEmailOnly?: boolean
}
type NormalizedIdentity = Partial<Record<IdentityField, string>> & {
  newsletterEmailOnly?: boolean
}
type SubmissionFieldMap = {
  collection: string
  email?: string
  phone?: string
  name?: string
}

const identityPairs = [
  ['email', 'phone'],
  ['email', 'name'],
  ['phone', 'name'],
] as const satisfies readonly (readonly [IdentityField, IdentityField])[]

const existingSubmissionFields: readonly SubmissionFieldMap[] = [
  {
    collection: COLLECTIONS.contactSubmissions,
    email: 'payload.email',
    phone: 'payload.phone',
    name: 'payload.fullName',
  },
  { collection: COLLECTIONS.newsletterSubmissions, email: 'payload.email' },
  {
    collection: COLLECTIONS.solarAssessmentSubmissions,
    phone: 'payload.phone',
    name: 'payload.name',
  },
  {
    collection: COLLECTIONS.customerEnquirySubmissions,
    email: 'payload.customer_email',
    phone: 'payload.mobile_number',
    name: 'payload.customer_name',
  },
  {
    collection: COLLECTIONS.warrantyPolicySubmissions,
    email: 'payload.email',
    phone: 'payload.phone',
    name: 'payload.customerName',
  },
  {
    collection: COLLECTIONS.purchaseOrderSubmissions,
    email: 'payload.email',
    phone: 'payload.phone',
    name: 'payload.customerName',
  },
  {
    collection: COLLECTIONS.invoiceReceiptSubmissions,
    email: 'payload.email',
    phone: 'payload.phone',
    name: 'payload.customerName',
  },
  {
    collection: COLLECTIONS.customerAgreementSubmissions,
    email: 'payload.email',
    phone: 'payload.phone',
    name: 'payload.customerName',
  },
  {
    collection: COLLECTIONS.installationChecklistSubmissions,
    email: 'payload.email',
    phone: 'payload.phone',
    name: 'payload.customerName',
  },
  {
    collection: COLLECTIONS.energySavingsReportSubmissions,
    email: 'payload.email',
    phone: 'payload.phone',
    name: 'payload.name',
  },
  {
    collection: COLLECTIONS.referrals,
    phone: 'referrer_phone',
    name: 'referrer_name',
  },
  {
    collection: COLLECTIONS.referrals,
    phone: 'referred_phone',
    name: 'referred_name',
  },
]

type SubmissionIdentitySaveResult<T> = { duplicate: true } | { duplicate: false; result: T }

function isDuplicateKeyError(error: unknown): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    (error.code === 11000 || error.code === '11000')
  )
}

function escapeRegularExpression(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function normalizeIdentity(identity: SubmissionIdentity): NormalizedIdentity {
  const email = typeof identity.email === 'string' ? identity.email.trim().toLowerCase() : ''
  const phone =
    typeof identity.phone === 'string' ? (normalizeIndianMobileNumber(identity.phone) ?? '') : ''
  const name =
    typeof identity.name === 'string' ? identity.name.trim().replace(/\s+/g, ' ').toLowerCase() : ''

  return {
    ...(email ? { email } : {}),
    ...(phone ? { phone } : {}),
    ...(name ? { name } : {}),
    ...(identity.newsletterEmailOnly ? { newsletterEmailOnly: true } : {}),
  }
}

function getIdentityPairs(identity: NormalizedIdentity) {
  return identityPairs.filter(([left, right]) => identity[left] && identity[right])
}

function getIdentityFilters(identity: NormalizedIdentity): Record<string, string>[] {
  const filters = getIdentityPairs(identity).map(([left, right]) => ({
    [left]: identity[left]!,
    [right]: identity[right]!,
  }))
  if (identity.newsletterEmailOnly && identity.email) {
    filters.push({ newsletter_email: identity.email })
  }
  return filters
}

function getIdentityReservationKeys(identity: NormalizedIdentity): string[] {
  const keys = getIdentityPairs(identity).map(([left, right]) =>
    JSON.stringify([left, identity[left], right, identity[right]]),
  )
  if (identity.newsletterEmailOnly && identity.email) {
    keys.push(JSON.stringify(['newsletter_email', identity.email]))
  }
  return [...new Set(keys)].map((key) => createHash('sha256').update(key).digest('hex'))
}

function hasIdentityToReserve(identity: NormalizedIdentity): boolean {
  return (
    getIdentityPairs(identity).length > 0 || Boolean(identity.newsletterEmailOnly && identity.email)
  )
}

function hasTwoMatches(left: NormalizedIdentity, right: NormalizedIdentity): boolean {
  let matches = 0
  for (const field of ['email', 'phone', 'name'] as const) {
    if (left[field] && left[field] === right[field]) matches += 1
  }
  return matches >= 2
}

function getNestedValue(document: Document, path: string): unknown {
  let value: unknown = document
  for (const part of path.split('.')) {
    if (typeof value !== 'object' || value === null || Array.isArray(value)) return undefined
    value = (value as Record<string, unknown>)[part]
  }
  return value
}

function getFieldQuery(field: IdentityField, value: string): unknown {
  if (field === 'phone') return { $exists: true }

  const pattern =
    field === 'name'
      ? `^\\s*${value.split(' ').map(escapeRegularExpression).join('\\s+')}\\s*$`
      : `^${escapeRegularExpression(value)}$`
  return { $regex: pattern, $options: 'i' }
}

async function hasExistingSubmission(database: Db, identity: NormalizedIdentity): Promise<boolean> {
  if (identity.newsletterEmailOnly && identity.email) {
    const existingNewsletter = await database
      .collection<Document>(COLLECTIONS.newsletterSubmissions)
      .findOne(
        { 'payload.email': getFieldQuery('email', identity.email) },
        { projection: { _id: 1 } },
      )
    return Boolean(existingNewsletter)
  }

  for (const fields of existingSubmissionFields) {
    const pairFilters = getIdentityPairs(identity).flatMap(([left, right]) => {
      const leftPath = fields[left]
      const rightPath = fields[right]
      if (!leftPath || !rightPath) return []
      return [
        {
          [leftPath]: getFieldQuery(left, identity[left]!),
          [rightPath]: getFieldQuery(right, identity[right]!),
        },
      ]
    })
    if (pairFilters.length === 0) continue

    const projection = Object.fromEntries(
      (['email', 'phone', 'name'] as const).flatMap((field) =>
        fields[field] ? [[fields[field], 1]] : [],
      ),
    )
    const candidates = await database
      .collection<Document>(fields.collection)
      .find({ $or: pairFilters })
      .project(projection)
      .toArray()

    if (
      candidates.some((document) => {
        const existingIdentity = normalizeIdentity({
          email: fields.email ? getNestedValue(document, fields.email) : undefined,
          phone: fields.phone ? getNestedValue(document, fields.phone) : undefined,
          name: fields.name ? getNestedValue(document, fields.name) : undefined,
        })
        return hasTwoMatches(identity, existingIdentity)
      })
    ) {
      return true
    }
  }

  return false
}

export function getSubmissionIdentityForForm(
  formType: string,
  data: Record<string, unknown>,
): SubmissionIdentity {
  switch (formType) {
    case 'contact':
      return { email: data.email, phone: data.phone, name: data.fullName }
    case 'newsletter':
      return { email: data.email, newsletterEmailOnly: true }
    case 'solar_assessment':
      return { phone: data.phone, name: data.name }
    case 'customer_enquiry':
      return { email: data.customer_email, phone: data.mobile_number, name: data.customer_name }
    case 'warranty_policy':
    case 'purchase_order':
    case 'invoice_receipt':
    case 'customer_agreement':
    case 'installation_checklist':
      return { email: data.email, phone: data.phone, name: data.customerName }
    default:
      return {}
  }
}

async function releaseReservations(database: Db, ids: ObjectId[]): Promise<void> {
  if (ids.length === 0) return
  try {
    await database.collection(COLLECTIONS.submissionIdentityKeys).deleteMany({ _id: { $in: ids } })
  } catch (error) {
    console.error(
      'Unable to release form-submission identity reservations.',
      error instanceof Error ? error.name : 'UNKNOWN',
    )
  }
}

export async function saveSubmissionUnlessDuplicate<T>(
  database: Db,
  identities: SubmissionIdentity | SubmissionIdentity[],
  save: () => Promise<T>,
): Promise<SubmissionIdentitySaveResult<T>> {
  const normalizedIdentities = (Array.isArray(identities) ? identities : [identities])
    .map(normalizeIdentity)
    .filter(hasIdentityToReserve)
  if (normalizedIdentities.length === 0) {
    return { duplicate: false, result: await save() }
  }

  const identityKeyCollection = database.collection(COLLECTIONS.submissionIdentityKeys)
  const legacyIdentityCollection = database.collection(COLLECTIONS.submissionIdentities)
  const reservedIds: ObjectId[] = []

  try {
    for (const identity of normalizedIdentities) {
      const reservationKeys = getIdentityReservationKeys(identity)
      const existingReservation = await identityKeyCollection.findOne(
        { reservation_key_hash: { $in: reservationKeys } },
        { projection: { _id: 1 } },
      )
      const legacyFilters = getIdentityFilters(identity)
      const existingLegacyIdentity =
        legacyFilters.length > 0
          ? await legacyIdentityCollection.findOne(
              { $or: legacyFilters },
              { projection: { _id: 1 } },
            )
          : null

      if (
        existingReservation ||
        existingLegacyIdentity ||
        (await hasExistingSubmission(database, identity))
      ) {
        await releaseReservations(database, reservedIds)
        return { duplicate: true }
      }

      for (const reservationKey of reservationKeys) {
        const result = await identityKeyCollection.insertOne({
          reservation_key_hash: reservationKey,
          created_at: new Date(),
        })
        reservedIds.push(result.insertedId)
      }
    }
  } catch (error) {
    await releaseReservations(database, reservedIds)
    if (isDuplicateKeyError(error)) return { duplicate: true }
    throw error
  }

  try {
    return { duplicate: false, result: await save() }
  } catch (error) {
    await releaseReservations(database, reservedIds)
    throw error
  }
}
