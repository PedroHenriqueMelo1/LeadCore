import { DeleteInstanceController } from './delete'
import { InstanceNotFound } from '../../services/errors/InstanceNotFound'
import { InstanceNotOwned } from '../../services/errors/InstanceNotOwned'

const makeServiceMock = () => ({
    execute: jest.fn()
})

describe('DeleteInstanceController', () => {
    test('should return 401 when userId is not in headers', async () => {
        const serviceMock = makeServiceMock()
        const sut = new DeleteInstanceController(serviceMock as any)

        const result = await sut.handle({
            params: { id: 'inst-1' },
            headers: {}
        })

        expect(result.statusCode).toBe(401)
    })

    test('should return 400 when instance id is not in params', async () => {
        const serviceMock = makeServiceMock()
        const sut = new DeleteInstanceController(serviceMock as any)

        const result = await sut.handle({
            params: {},
            headers: { userid: '1' }
        })

        expect(result.statusCode).toBe(400)
    })

    test('should return 404 when instance not found', async () => {
        const serviceMock = makeServiceMock()
        serviceMock.execute.mockResolvedValue(new InstanceNotFound('inst-404'))
        const sut = new DeleteInstanceController(serviceMock as any)

        const result = await sut.handle({
            params: { id: 'inst-404' },
            headers: { userid: '1' }
        })

        expect(result.statusCode).toBe(404)
    })

    test('should return 403 when instance not owned', async () => {
        const serviceMock = makeServiceMock()
        serviceMock.execute.mockResolvedValue(new InstanceNotOwned())
        const sut = new DeleteInstanceController(serviceMock as any)

        const result = await sut.handle({
            params: { id: 'inst-1' },
            headers: { userid: '1' }
        })

        expect(result.statusCode).toBe(403)
    })

    test('should return 200 with success body', async () => {
        const serviceMock = makeServiceMock()
        serviceMock.execute.mockResolvedValue({ deleted: true })
        const sut = new DeleteInstanceController(serviceMock as any)

        const result = await sut.handle({
            params: { id: 'inst-1' },
            headers: { userid: '1' }
        })

        expect(result.statusCode).toBe(200)
        expect(result.body).toEqual({ deleted: true })
        expect(serviceMock.execute).toHaveBeenCalledWith('1', 'inst-1')
    })
})