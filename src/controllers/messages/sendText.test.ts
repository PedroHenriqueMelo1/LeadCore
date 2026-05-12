import { SendTextController } from './sendText'
import { MissingParamError } from '../../controllers/errors/MissingFieldError'
import { InstanceNotFound } from '../../services/errors/InstanceNotFound'
import { InstanceNotOwned } from '../../services/errors/InstanceNotOwned'

const makeServiceMock = () => ({
    execute: jest.fn()
})

describe('SendTextController', () => {
    test('should return 400 when body is missing', async () => {
        const serviceMock = makeServiceMock()
        const sut = new SendTextController(serviceMock as any)

        const result = await sut.handle({ headers: {} })

        expect(result.statusCode).toBe(400)
    })

    test('should return 401 when userId is not in headers', async () => {
        const serviceMock = makeServiceMock()
        const sut = new SendTextController(serviceMock as any)

        const result = await sut.handle({
            body: { to: '5521999999999', text: 'Hello' },
            params: { id: 'inst-1' },
            headers: {}
        })

        expect(result.statusCode).toBe(401)
    })

    test('should return 400 when to is missing', async () => {
        const serviceMock = makeServiceMock()
        const sut = new SendTextController(serviceMock as any)

        const result = await sut.handle({
            body: { text: 'Hello' },
            params: { id: 'inst-1' },
            headers: { userid: '1' }
        })

        expect(result.statusCode).toBe(400)
        expect((result.body as any).name).toBe('MissingParamError')
    })

    test('should return 400 when text is missing', async () => {
        const serviceMock = makeServiceMock()
        const sut = new SendTextController(serviceMock as any)

        const result = await sut.handle({
            body: { to: '5521999999999' },
            params: { id: 'inst-1' },
            headers: { userid: '1' }
        })

        expect(result.statusCode).toBe(400)
        expect((result.body as any).name).toBe('MissingParamError')
    })

    test('should return 404 when instance not found', async () => {
        const serviceMock = makeServiceMock()
        serviceMock.execute.mockResolvedValue(new InstanceNotFound('inst-404'))
        const sut = new SendTextController(serviceMock as any)

        const result = await sut.handle({
            body: { to: '5521999999999', text: 'Hello' },
            params: { id: 'inst-404' },
            headers: { userid: '1' }
        })

        expect(result.statusCode).toBe(404)
    })

    test('should return 403 when instance not owned', async () => {
        const serviceMock = makeServiceMock()
        serviceMock.execute.mockResolvedValue(new InstanceNotOwned())
        const sut = new SendTextController(serviceMock as any)

        const result = await sut.handle({
            body: { to: '5521999999999', text: 'Hello' },
            params: { id: 'inst-1' },
            headers: { userid: '1' }
        })

        expect(result.statusCode).toBe(403)
    })

    test('should return 500 when service returns unknown error', async () => {
        const serviceMock = makeServiceMock()
        serviceMock.execute.mockResolvedValue(new Error('unknown'))
        const sut = new SendTextController(serviceMock as any)

        const result = await sut.handle({
            body: { to: '5521999999999', text: 'Hello' },
            params: { id: 'inst-1' },
            headers: { userid: '1' }
        })

        expect(result.statusCode).toBe(500)
    })

    test('should return 200 with message data on success', async () => {
        const serviceMock = makeServiceMock()
        serviceMock.execute.mockResolvedValue({
            instanceId: 'inst-1',
            instanceName: 'my-instance',
            to: '5521999999999',
            messageId: 'msg-123'
        })
        const sut = new SendTextController(serviceMock as any)

        const result = await sut.handle({
            body: { to: '5521999999999', text: 'Hello!' },
            params: { id: 'inst-1' },
            headers: { userid: '1' }
        })

        expect(result.statusCode).toBe(200)
        expect(result.body).toEqual({
            instanceId: 'inst-1',
            instanceName: 'my-instance',
            to: '5521999999999',
            messageId: 'msg-123'
        })
        expect(serviceMock.execute).toHaveBeenCalledWith('1', 'inst-1', '5521999999999', 'Hello!')
    })
})