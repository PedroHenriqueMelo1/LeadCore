import { CreateInstanceController } from './create'
import { CreateInstanceService } from '../../services/instances/create/service'
import { InstanceLimitReached } from '../../services/errors/InstanceLimitReached'

const makeServiceMock = () => ({
    execute: jest.fn()
})

describe('CreateInstanceController', () => {
    test('should return 400 when body is missing', async () => {
        const serviceMock = makeServiceMock()
        const sut = new CreateInstanceController(serviceMock as any)

        const result = await sut.handle({ headers: {} })

        expect(result.statusCode).toBe(400)
        expect((result.body as any).name).toBe('MissingParamError')
    })

    test('should return 400 when instanceName is missing', async () => {
        const serviceMock = makeServiceMock()
        const sut = new CreateInstanceController(serviceMock as any)

        const result = await sut.handle({
            body: {},
            headers: { userid: '1' }
        })

        expect(result.statusCode).toBe(400)
        expect((result.body as any).name).toBe('MissingParamError')
    })

    test('should return 401 when userId is not in headers', async () => {
        const serviceMock = makeServiceMock()
        const sut = new CreateInstanceController(serviceMock as any)

        const result = await sut.handle({
            body: { instanceName: 'test' },
            headers: {}
        })

        expect(result.statusCode).toBe(401)
    })

    test('should return 400 when instance limit is reached', async () => {
        const serviceMock = makeServiceMock()
        serviceMock.execute.mockResolvedValue(new InstanceLimitReached(3))
        const sut = new CreateInstanceController(serviceMock as any)

        const result = await sut.handle({
            body: { instanceName: 'test-new' },
            headers: { userid: '1' }
        })

        expect(result.statusCode).toBe(400)
        expect(serviceMock.execute).toHaveBeenCalledWith('1', 'test-new')
    })

    test('should return 500 when service returns unknown error', async () => {
        const serviceMock = makeServiceMock()
        serviceMock.execute.mockResolvedValue(new Error('unknown'))
        const sut = new CreateInstanceController(serviceMock as any)

        const result = await sut.handle({
            body: { instanceName: 'test-new' },
            headers: { userid: '1' }
        })

        expect(result.statusCode).toBe(500)
    })

    test('should return 201 with instance data on success', async () => {
        const serviceMock = makeServiceMock()
        serviceMock.execute.mockResolvedValue({
            id: 'inst-1',
            instanceName: 'test-new',
            status: 'pending',
            evolutionData: { status: 'created' }
        })
        const sut = new CreateInstanceController(serviceMock as any)

        const result = await sut.handle({
            body: { instanceName: 'test-new' },
            headers: { userid: '2' }
        })

        expect(result.statusCode).toBe(201)
        expect(result.body).toEqual({
            id: 'inst-1',
            instanceName: 'test-new',
            status: 'pending',
            evolutionData: { status: 'created' }
        })
    })
})