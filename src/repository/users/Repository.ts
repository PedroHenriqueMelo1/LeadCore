import pool from '../../config/database.ts'
import { UserDataToQuery } from './protocols/query-data.ts'
import { IUserRepository } from './protocols/contract.ts'
import { RepositoryError } from './errors/RepositoryError.ts'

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
            throw new RepositoryError('findRegisterbylogin', String(err))
        }
    }
}