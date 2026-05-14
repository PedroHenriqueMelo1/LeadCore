import { MongoClient, Db } from 'mongodb'
import { logger } from '../infra/logger'

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017'
const MONGO_DB = process.env.MONGO_DB || 'leadcore'

let client: MongoClient
let db: Db

export async function connectMongo(): Promise<Db> {
  if (db) return db

  client = new MongoClient(MONGO_URI)
  await client.connect()
  db = client.db(MONGO_DB)

  await db.collection('lead_sessions').createIndex({ remoteJid: 1, instance: 1 }, { unique: true })

  logger.info('MongoDB conectado')
  return db
}

export async function getMongoDb(): Promise<Db> {
  if (!db) {
    return connectMongo()
  }
  return db
}
