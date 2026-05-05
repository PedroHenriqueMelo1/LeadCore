import pool from '../../config/database.ts'
import { UserDataToQuery } from './protocols/query-data.ts'
import { IUserRepository } from './protocols/contract.ts'
import { RepositoryError } from './errors/RepositoryError.ts'
import { DuplicateEmailError } from './errors/DuplicateEmailError.ts'
import { logger } from '../../infra/logger/index.ts'
import { UserEntity } from '../../../domain/User/user.ts'

export class UserRepository implements IUserRepository {

    async findRegisterbylogin(data: UserDataToQuery) {
        try {
            const queryResult = await pool.query(
                'SELECT * FROM users WHERE login = $1',
                [data.email]
            )

            if (!queryResult.rows[0]) {
                return null
            }

            return {
                userId: queryResult.rows[0].id.toString(),
                hashedPassword: queryResult.rows[0].password
            }
        }
        catch(err) {
            logger.error(`Erro no repositório UserEmail: ${data.email} Erro: ${err}`)
            throw new RepositoryError('findRegisterbylogin', String(err))
        }
    }

    async create(user: UserEntity, hashedPassword: string) {
        try {
            const queryResult = await pool.query(
                `INSERT INTO users (name, cpf, email, password, password_confirmation)
                 VALUES ($1, $2, $3, $4, $5)
                 RETURNING id`,
                [
                    user.name.value,
                    user.cpf,
                    user.email.value,
                    hashedPassword,
                    user.passwordConfirmation
                ]
            )

            return { userId: queryResult.rows[0].id.toString() }
        }
        catch(err: any) {
            if (err.code === '23505') {
                throw new DuplicateEmailError(user.email.value)
            }
            logger.error(`Erro ao criar usuário ${user.email.value}: ${err}`)
            throw new RepositoryError('create', String(err))
        }
    }
}