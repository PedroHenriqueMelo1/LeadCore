import pool from '../../config/database'
import { IInstanceRepository } from '../../domain/ports/InstanceRepository'
import { logger } from '../../infra/logger'

export class InstanceRepository implements IInstanceRepository {

    async create(userId: string, instanceName: string, evolutionData: object) {
        try {
            const queryResult = await pool.query(
                `INSERT INTO instances (user_id, instance_name, evolution_data, status)
                 VALUES ($1, $2, $3, 'pending')
                 RETURNING id`,
                [userId, instanceName, JSON.stringify(evolutionData)]
            )

            return {
                id: queryResult.rows[0].id.toString(),
                userId,
                instanceName,
                status: 'pending'
            }
        } catch (err: any) {
            logger.error(`Erro ao criar instância ${instanceName} para usuário ${userId}: ${err}`)
            throw err
        }
    }

    async findByUser(userId: string) {
        try {
            const queryResult = await pool.query(
                'SELECT * FROM instances WHERE user_id = $1 ORDER BY created_at DESC',
                [userId]
            )

            return queryResult.rows.map(row => ({
                id: row.id.toString(),
                userId: row.user_id.toString(),
                instanceName: row.instance_name,
                phoneNumber: row.phone_number,
                status: row.status,
                evolutionData: row.evolution_data,
                createdAt: row.created_at,
                updatedAt: row.updated_at
            }))
        } catch (err: any) {
            logger.error(`Erro ao listar instâncias do usuário ${userId}: ${err}`)
            throw err
        }
    }

    async findById(id: string) {
        try {
            const queryResult = await pool.query(
                'SELECT * FROM instances WHERE id = $1',
                [id]
            )

            if (!queryResult.rows[0]) {
                return null
            }

            const row = queryResult.rows[0]
            return {
                id: row.id.toString(),
                userId: row.user_id.toString(),
                instanceName: row.instance_name,
                phoneNumber: row.phone_number,
                status: row.status,
                evolutionData: row.evolution_data,
                createdAt: row.created_at,
                updatedAt: row.updated_at
            }
        } catch (err: any) {
            logger.error(`Erro ao buscar instância ${id}: ${err}`)
            throw err
        }
    }

    async findByNameAndUser(userId: string, instanceName: string) {
        try {
            const queryResult = await pool.query(
                'SELECT * FROM instances WHERE user_id = $1 AND instance_name = $2',
                [userId, instanceName]
            )

            if (!queryResult.rows[0]) {
                return null
            }

            return {
                id: queryResult.rows[0].id.toString(),
                userId: queryResult.rows[0].user_id.toString(),
                instanceName: queryResult.rows[0].instance_name,
                status: queryResult.rows[0].status
            }
        } catch (err: any) {
            logger.error(`Erro ao buscar instância ${instanceName}: ${err}`)
            throw err
        }
    }

    async countByUser(userId: string) {
        try {
            const queryResult = await pool.query(
                'SELECT COUNT(*) as count FROM instances WHERE user_id = $1',
                [userId]
            )

            return parseInt(queryResult.rows[0].count, 10)
        } catch (err: any) {
            logger.error(`Erro ao contar instâncias do usuário ${userId}: ${err}`)
            throw err
        }
    }

    async delete(id: string) {
        try {
            await pool.query('DELETE FROM instances WHERE id = $1', [id])
        } catch (err: any) {
            logger.error(`Erro ao deletar instância ${id}: ${err}`)
            throw err
        }
    }

    async updateStatus(id: string, status: string) {
        try {
            await pool.query(
                'UPDATE instances SET status = $1, updated_at = NOW() WHERE id = $2',
                [status, id]
            )
        } catch (err: any) {
            logger.error(`Erro ao atualizar status da instância ${id}: ${err}`)
            throw err
        }
    }
}