import { LoginController } from './login'
import { QueryNotFound } from '../../services/errors/QueryNotFound'
import { PasswordDontMatch } from '../../services/errors/PasswordDontMatch'

const makeAuthServiceMock = () => ({
    execute: jest.fn()
})

describe('LoginController cases', () => {

    test('Ensure return 400 if no email', async () => {
        const serviceMock = makeAuthServiceMock()
        const sut = new LoginController(serviceMock)

        const result = await sut.handle({
            body: { password: 'any_password' }
        })

        expect(result.statusCode).toBe(400)
        expect((result.body as any).name).toBe('MissingParamError')
    })

    test('Ensure return 400 if no password', async () => {
        const serviceMock = makeAuthServiceMock()
        const sut = new LoginController(serviceMock)

        const result = await sut.handle({
            body: { email: 'any_email' }
        })

        expect(result.statusCode).toBe(400)
        expect((result.body as any).name).toBe('MissingParamError')
    })

    test('Ensure return 404 if user not found', async () => {
        const serviceMock = makeAuthServiceMock()
        serviceMock.execute.mockResolvedValue(new QueryNotFound('x'))
        const sut = new LoginController(serviceMock)

        const result = await sut.handle({
            body: { email: 'pepe@gmail.com', password: 'any_password' }
        })

        expect(result.statusCode).toBe(404)
    })

    test('Ensure return 401 if password wrong', async () => {
        const serviceMock = makeAuthServiceMock()
        serviceMock.execute.mockResolvedValue(new PasswordDontMatch('x'))
        const sut = new LoginController(serviceMock)

        const result = await sut.handle({
            body: { email: 'pepe@gmail.com', password: 'wrong_password' }
        })

        expect(result.statusCode).toBe(401)
    })

    test('Ensure return 200 with token on success', async () => {
        const serviceMock = makeAuthServiceMock()
        serviceMock.execute.mockResolvedValue({ ok: true, token: 'jwt_fake' })
        const sut = new LoginController(serviceMock)

        const result = await sut.handle({
            body: { email: 'pepe@gmail.com', password: 'correct_password' }
        })

        expect(result.statusCode).toBe(200)
        expect(result.body).toEqual({ token: 'jwt_fake' })
    })
})