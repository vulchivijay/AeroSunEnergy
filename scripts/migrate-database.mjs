import { isDeepStrictEqual } from 'node:util'
import nextEnv from '@next/env'
import { MongoClient } from 'mongodb'

const { loadEnvConfig } = nextEnv

loadEnvConfig(process.cwd())

const uri = process.env._MONGODB_URI?.trim()
const databaseName = process.env._MONGODB_DB?.trim()

if (!uri || !databaseName) {
  throw new Error('_MONGODB_URI and _MONGODB_DB are required.')
}

const collectionRenames = [
  ['auth_users', 'users'],
  ['auth_sessions', 'sessions'],
  ['solar_referrals', 'referrals'],
  ['website_form_submissions', 'contact_submissions'],
  ['submissions', 'contact_submissions'],
  ['energy_savings_report_bills.files', 'report_bills.files'],
  ['energy_savings_report_bills.chunks', 'report_bills.chunks'],
]

const client = new MongoClient(uri, {
  serverSelectionTimeoutMS: 10_000,
})

async function ensureIndexes(database) {
  await Promise.all([
    database
      .collection('users')
      .createIndex({ email: 1 }, { unique: true, name: 'uq_auth_users_email' }),
    database
      .collection('sessions')
      .createIndex({ token_hash: 1 }, { unique: true, name: 'uq_auth_sessions_token_hash' }),
    database
      .collection('sessions')
      .createIndex({ expires_at: 1 }, { name: 'ix_auth_sessions_expires_at' }),
    database
      .collection('referrals')
      .createIndex(
        { reference_code: 1 },
        { unique: true, name: 'uq_solar_referrals_reference_code' },
      ),
    database
      .collection('referrals')
      .createIndex({ status: 1, created_at: -1 }, { name: 'ix_solar_referrals_status_created_at' }),
    database
      .collection('contact_submissions')
      .createIndex(
        { reference_code: 1 },
        { unique: true, name: 'uq_contact_submissions_reference_code' },
      ),
    database
      .collection('contact_submissions')
      .createIndex(
        { status: 1, created_at: -1 },
        { name: 'ix_contact_submissions_status_created' },
      ),
    database
      .collection('report_bills.files')
      .createIndex({ filename: 1, uploadDate: 1 }, { name: 'filename_1_uploadDate_1' }),
    database
      .collection('report_bills.chunks')
      .createIndex({ files_id: 1, n: 1 }, { unique: true, name: 'files_id_1_n_1' }),
  ])
}

async function collectionExists(database, name) {
  return Boolean(await database.listCollections({ name }, { nameOnly: true }).next())
}

async function copyBatch(sourceName, targetName, target, documents) {
  const ids = documents.map((document) => document._id)
  const existingDocuments = await target.find({ _id: { $in: ids } }).toArray()
  const existingById = new Map(
    existingDocuments.map((document) => [String(document._id), document]),
  )
  const missingDocuments = []

  for (const document of documents) {
    const existing = existingById.get(String(document._id))
    if (existing && !isDeepStrictEqual(existing, document)) {
      throw new Error(
        `Cannot migrate ${sourceName} to ${targetName}: conflicting document ${String(document._id)}.`,
      )
    }
    if (!existing) missingDocuments.push(document)
  }

  if (missingDocuments.length > 0) {
    await target.insertMany(missingDocuments, { ordered: true })
  }

  return missingDocuments.length
}

async function migrateCollection(database, sourceName, targetName) {
  if (!(await collectionExists(database, sourceName))) {
    console.log(`Skipping ${sourceName}; source collection does not exist.`)
    return null
  }

  const source = database.collection(sourceName)
  const target = database.collection(targetName)
  const sourceCountBefore = await source.countDocuments()
  const targetCountBefore = await target.countDocuments()
  let batch = []
  let copiedCount = 0

  for await (const document of source.find({}).batchSize(50)) {
    batch.push(document)
    if (batch.length === 50) {
      copiedCount += await copyBatch(sourceName, targetName, target, batch)
      batch = []
    }
  }
  if (batch.length > 0) {
    copiedCount += await copyBatch(sourceName, targetName, target, batch)
  }

  const [sourceCountAfter, targetCount] = await Promise.all([
    source.countDocuments(),
    target.countDocuments(),
  ])
  if (sourceCountAfter !== sourceCountBefore || targetCount !== targetCountBefore + copiedCount) {
    throw new Error(
      `Migration verification failed for ${sourceName} -> ${targetName}: source=${sourceCountAfter}, targetBefore=${targetCountBefore}, copied=${copiedCount}, targetAfter=${targetCount}. Source collection was retained.`,
    )
  }

  console.log(`Verified ${sourceName} -> ${targetName} (${copiedCount} new documents).`)
  return source
}

try {
  await client.connect()
  const database = client.db(databaseName)

  const legacyCollectionsExist = await Promise.all(
    collectionRenames.map(([sourceName]) => collectionExists(database, sourceName)),
  )
  if (!legacyCollectionsExist.some(Boolean)) {
    console.log('No legacy collections found; migration is already complete or not required.')
  } else {
    await ensureIndexes(database)

    const sourceCollections = []
    for (const [sourceName, targetName] of collectionRenames) {
      const source = await migrateCollection(database, sourceName, targetName)
      if (source) sourceCollections.push(source)
    }

    for (const source of sourceCollections) {
      await source.drop()
      console.log(`Removed migrated source collection ${source.collectionName}.`)
    }

    console.log('Collection migrations and indexes are ready.')
  }
} finally {
  await client.close()
}
