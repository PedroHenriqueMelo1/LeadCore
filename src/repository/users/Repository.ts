import pool from '../../config/database.ts'
import { UserDataToQuery } from './protocols/query-data.ts'
import { IUserRepository } from './protocols/contract.ts'
import { RepositoryError } from './errors/RepositoryError.ts'
import { DuplicatedRegister } from './errors/duplicateRegister.ts'
import { logger } from '../../infra/logger/index.ts'
import { UserEntity } from '../../domain/User/user.ts'

export class UserRepository implements IUserRepository {

    async findRegisterbylogin(data: UserDataToQuery) {
        try {
            const queryResult = await pool.query(
                'SELECT * FROM users WHERE email = $1',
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
        catch(err: any) {
            if(err.code == 'ECONNREFUSED') {
                 logger.error(`{Repository: User, Method: findRegisterByLogin, DatabaseIssue: true, details: ${err.code}`)
                 throw new RepositoryError('findRegisterbylogin', String(err))
            }
            
                logger.error(`{Repository: User, Method: findRegisterByLogin, DatabaseIssue: Unknown, details: ${err}`)
                throw new RepositoryError('findRegisterbylogin', String(err))

          
        }
    }

    async create(user: UserEntity, hashedPassword: string) {
        try {
            const queryResult = await pool.query(
                `INSERT INTO users (name, cpf, email, password)
                 VALUES ($1, $2, $3, $4)
                 RETURNING id`,
                [
                    user.name.value,
                    user.cpf,
                    user.email.value,
                    hashedPassword,
        
                ]
            )

            return { userId: queryResult.rows[0].id.toString() }
        }
        catch(err: any) {
            if (err.code === '23505') {
                return new DuplicatedRegister("Email ou CPF duplicados.")
            }
            logger.error(`Erro ao criar usuário ${user.email.value}: ${err}`)
            throw new RepositoryError('create', String(err))
        }
    }
}