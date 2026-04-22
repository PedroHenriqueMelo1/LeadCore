import { UserRepository } from './Repository'
import { RepositoryError } from './errors/RepositoryError'

jest.mock('../../config/database.ts', () => ({
    __esModule: true,
    default: {
        query: jest.fn()
    }
}))

import pool from '../../config/database.ts'

describe('Suit case for Repository Users', () => {

    afterEach(() => {
        jest.clearAllMocks()
    })

    test('Ensure pg pool return data with correct structure', async () => {
        (pool.query as jest.Mock).mockResolvedValue({
            rows: [{ id: 1, password: '$2b$10$hashfalso' }]
        })

        const sut = new UserRepository()
        const result = await sut.findRegisterbylogin({ email: 'pepe@gmail.com' })

        expect(pool.query).toHaveBeenCalledWith(
            'SELECT * FROM users WHERE login = $1',
            ['pepe@gmail.com']
        )
        expect(result).toEqual({
            userId: '1',
            hashedPassword: '$2b$10$hashfalso'
        })
    })

    test('Ensure return null when user not found', async () => {
        (pool.query as jest.Mock).mockResolvedValue({ rows: [] })

        const sut = new UserRepository()
        const result = await sut.findRegisterbylogin({ email: 'inexistente@gmail.com' })

        expect(result).toBeNull()
    })

    test('Ensure throw error on database failure', async () => {
        (pool.query as jest.Mock).mockRejectedValue(new Error('Connection failed'))

        const sut = new UserRepository()

        await expect(
            sut.findRegisterbylogin({ email: 'test@gmail.com' })
        ).rejects.toThrow('Repository error during findRegisterbylogin: Error: Connection failed')
    })
})