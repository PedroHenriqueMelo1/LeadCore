import { LeadRepositoryMongo, LeadSession } from '../../domain/ports/LeadRepositoryMongo'
import { getMongoDb } from '../../config/mongodb'
import { logger } from '../../infra/logger'
import { WithId, Document } from 'mongodb'

function toLeadSession(doc: WithId<Document>): LeadSession {
  return {
    remoteJid: doc.remoteJid,
    step: doc.step ?? 'start',
    instance: doc.instance,
    data: {
      out_messages: doc.data?.out_messages ?? [],
      in_messages: doc.data?.in_messages ?? [],
    }
  }
}

export class MongoLeadRepository implements LeadRepositoryMongo {

  async findByRemoteJid(remoteJid: string): Promise<LeadSession | null> {
    try {
      const db = await getMongoDb()
      const doc = await db.collection('lead_sessions').findOne({ remoteJid })
      if (!doc) return null
      return toLeadSession(doc)
    } catch (err: any) {
      logger.error(`Erro ao buscar lead session por remoteJid ${remoteJid}: ${err}`)
      throw err
    }
  }

  async create(remoteJid: string, instance: string): Promise<boolean> {
    try {
      const db = await getMongoDb()
      await db.collection('lead_sessions').insertOne({
        remoteJid,
        instance,
        step: 'start',
        data: {
          out_messages: [],
          in_messages: [],
        },
        createdAt: new Date(),
        updatedAt: new Date(),
      })
      return true
    } catch (err: any) {
      logger.error(`Erro ao criar lead session ${remoteJid}: ${err}`)
      throw err
    }
  }

  async delete(remoteJid: string, instance: string): Promise<boolean> {
    try {
      const db = await getMongoDb()
      const result = await db.collection('lead_sessions').deleteOne({ remoteJid, instance })
      return result.deletedCount > 0
    } catch (err: any) {
      logger.error(`Erro ao deletar lead session ${remoteJid}: ${err}`)
      throw err
    }
  }

  async alterByJid(remoteJid: string, instance: string): Promise<boolean> {
    try {
      const db = await getMongoDb()
      const result = await db.collection('lead_sessions').updateOne(
        { remoteJid },
        { $set: { instance, updatedAt: new Date() } }
      )
      return result.matchedCount > 0
    } catch (err: any) {
      logger.error(`Erro ao alterar lead session ${remoteJid}: ${err}`)
      throw err
    }
  }
}
