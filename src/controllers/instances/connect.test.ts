import { ConnectInstanceController } from './connect'
import { InstanceNotFound } from '../../services/errors/InstanceNotFound'
import { InstanceNotOwned } from '../../services/errors/InstanceNotOwned'

const makeServiceMock = () => ({
    execute: jest.fn()
})

describe('ConnectInstanceController', () => {
    test('should return 401 when userId is not in headers', async () => {
        const serviceMock = makeServiceMock()
        const sut = new ConnectInstanceController(serviceMock as any)

        const result = await sut.handle({
            params: { id: 'inst-1' },
            headers: {}
        })

        expect(result.statusCode).toBe(401)
    })

    test('should return 400 when instance id is not in params', async () => {
        const serviceMock = makeServiceMock()
        const sut = new ConnectInstanceController(serviceMock as any)

        const result = await sut.handle({
            params: {},
            headers: { userid: '1' }
        })

        expect(result.statusCode).toBe(400)
    })

    test('should return 404 when instance not found', async () => {
        const serviceMock = makeServiceMock()
        serviceMock.execute.mockResolvedValue(new InstanceNotFound('inst-404'))
        const sut = new ConnectInstanceController(serviceMock as any)

        const result = await sut.handle({
            params: { id: 'inst-404' },
            headers: { userid: '1' }
        })

        expect(result.statusCode).toBe(404)
    })

    test('should return 403 when instance not owned', async () => {
        const serviceMock = makeServiceMock()
        serviceMock.execute.mockResolvedValue(new InstanceNotOwned())
        const sut = new ConnectInstanceController(serviceMock as any)

        const result = await sut.handle({
            params: { id: 'inst-1' },
            headers: { userid: '1' }
        })

        expect(result.statusCode).toBe(403)
    })

    test('should return 200 with QR code data', async () => {
        const serviceMock = makeServiceMock()
        serviceMock.execute.mockResolvedValue({
            instanceId: 'inst-1',
            instanceName: 'my-instance',
            qrCode: 'base64-qr'
        })
        const sut = new ConnectInstanceController(serviceMock as any)

        const result = await sut.handle({
            params: { id: 'inst-1' },
            headers: { userid: '1' }
        })

        expect(result.statusCode).toBe(200)
        expect(result.body).toEqual({
            instanceId: 'inst-1',
            instanceName: 'my-instance',
            qrCode: 'base64-qr'
        })
        expect(serviceMock.execute).toHaveBeenCalledWith('1', 'inst-1')
    })

    test('should return 500 when service throws unknown error', async () => {
        const serviceMock = makeServiceMock()
        serviceMock.execute.mockResolvedValue(new Error('unknown'))
        const sut = new ConnectInstanceController(serviceMock as any)

        const result = await sut.handle({
            params: { id: 'inst-1' },
            headers: { userid: '1' }
        })

        expect(result.statusCode).toBe(500)
    })
})