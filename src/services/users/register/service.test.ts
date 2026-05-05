import { RegisterUserService } from './service'
import { UserInput } from '../../../domain/User/protocol'
import { PasswordProtection } from '../../../domain/providers/PasswordProtection'

const makeUserRepositoryMock = () => ({
    create: jest.fn(),
    findRegisterbylogin: jest.fn().mockResolvedValue(null)
})

const makePasswordHasherMock = () => ({
    hash: jest.fn().mockResolvedValue('hashed_password')
}) as any as PasswordProtection

describe('RegisterUserService', () => {
    describe('Validation', () => {
        test('Ensure return InvalidEmailError if email is invalid', async () => {
            const repositoryMock = makeUserRepositoryMock()
            const passwordHasherMock = makePasswordHasherMock()
            const sut = new RegisterUserService(repositoryMock as any, passwordHasherMock)

            const input: UserInput = {
                name: 'any_name',
                cpf: '12345678900',
                email: 'invalid-email',
                password: 'Password123',
                passwordConfirmation: 'Password123'
            }

            const result = await sut.execute(input)

            expect(result.constructor.name).toBe('InvalidEmailError')
            expect((result as Error).message).toBe('Invalid email')
        })

        test('Ensure return InvalidNameError if name is empty', async () => {
            const repositoryMock = makeUserRepositoryMock()
            const passwordHasherMock = makePasswordHasherMock()
            const sut = new RegisterUserService(repositoryMock as any, passwordHasherMock)

            const input: UserInput = {
                name: '',
                cpf: '12345678900',
                email: 'any@email.com',
                password: 'Password123',
                passwordConfirmation: 'Password123'
            }

            const result = await sut.execute(input)

            expect(result.constructor.name).toBe('InvalidNameError')
            expect((result as Error).message).toBe('Invalid name')
        })
    })
})