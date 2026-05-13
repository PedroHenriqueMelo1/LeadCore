import pool from '../../config/database'
import { ILeadRepository } from '../../domain/ports/LeadRepository'
import { logger } from '../../infra/logger'

export class LeadRepository implements ILeadRepository {

    async findByRemoteJid(remoteJid: string) {
        try {
            const result = await pool.query(
                'SELECT * FROM leads WHERE remote_jid = $1',
                [remoteJid]
            )

            if (!result.rows[0]) {
                return null
            }

            const row = result.rows[0]
            return {
                id: row.id.toString(),
                remoteJid: row.remote_jid,
                instanceName: row.instance_name,
                status: row.status,
                createdAt: row.created_at,
                updatedAt: row.updated_at
            }
        } catch (err: any) {
            logger.error(`Erro ao buscar lead por remoteJid ${remoteJid}: ${err}`)
            throw err
        }
    }

    async create(remoteJid: string, instanceName: string, status: string) {
        try {
            const result = await pool.query(
                `INSERT INTO leads (remote_jid, instance_name, status)
                 VALUES ($1, $2, $3)
                 RETURNING id`,
                [remoteJid, instanceName, status]
            )

            return {
                id: result.rows[0].id.toString(),
                remoteJid,
                instanceName,
                status
            }
        } catch (err: any) {
            logger.error(`Erro ao criar lead ${remoteJid}: ${err}`)
            throw err
        }
    }

    async updateStatus(id: string, status: string) {
        try {
            await pool.query(
                'UPDATE leads SET status = $1, updated_at = NOW() WHERE id = $2',
                [status, id]
            )
        } catch (err: any) {
            logger.error(`Erro ao atualizar status do lead ${id}: ${err}`)
            throw err
        }
    }
}