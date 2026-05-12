import { ConnectInstanceService } from './service'
import { InstanceNotFound } from '../../errors/InstanceNotFound'
import { InstanceNotOwned } from '../../errors/InstanceNotOwned'

const makeRepositoryMock = () => ({
    findById: jest.fn(),
    delete: jest.fn(),
    findByUser: jest.fn(),
    findByNameAndUser: jest.fn(),
    countByUser: jest.fn(),
    create: jest.fn(),
    updateStatus: jest.fn()
})

const makeEvolutionClientMock = () => ({
    connectInstance: jest.fn(),
    createInstance: jest.fn(),
    getInstance: jest.fn(),
    deleteInstance: jest.fn(),
    disconnectInstance: jest.fn(),
    restartInstance: jest.fn(),
    sendText: jest.fn(),
    sendMedia: jest.fn()
})

describe('ConnectInstanceService', () => {
    test('should return InstanceNotFound when instance does not exist', async () => {
        const repositoryMock = makeRepositoryMock()
        repositoryMock.findById.mockResolvedValue(null)
        const evolutionClientMock = makeEvolutionClientMock()
        const sut = new ConnectInstanceService(repositoryMock as any, evolutionClientMock as any)

        const result = await sut.execute('user-1', 'inst-404')

        expect(result).toBeInstanceOf(InstanceNotFound)
        expect(evolutionClientMock.connectInstance).not.toHaveBeenCalled()
    })

    test('should return InstanceNotOwned when instance belongs to another user', async () => {
        const repositoryMock = makeRepositoryMock()
        repositoryMock.findById.mockResolvedValue({
            id: 'inst-1',
            userId: 'other-user',
            instanceName: 'my-instance'
        })
        const evolutionClientMock = makeEvolutionClientMock()
        const sut = new ConnectInstanceService(repositoryMock as any, evolutionClientMock as any)

        const result = await sut.execute('user-1', 'inst-1')

        expect(result).toBeInstanceOf(InstanceNotOwned)
        expect(evolutionClientMock.connectInstance).not.toHaveBeenCalled()
    })

    test('should connect via Evolution and return QR code', async () => {
        const repositoryMock = makeRepositoryMock()
        repositoryMock.findById.mockResolvedValue({
            id: 'inst-1',
            userId: 'user-1',
            instanceName: 'my-instance'
        })
        const evolutionClientMock = makeEvolutionClientMock()
        evolutionClientMock.connectInstance.mockResolvedValue({ qrCode: 'base64-qr-code' })
        const sut = new ConnectInstanceService(repositoryMock as any, evolutionClientMock as any)

        const result = await sut.execute('user-1', 'inst-1')

        expect(evolutionClientMock.connectInstance).toHaveBeenCalledWith('my-instance')
        expect(result).toEqual({
            instanceId: 'inst-1',
            instanceName: 'my-instance',
            qrCode: 'base64-qr-code'
        })
    })

    test('should propagate Evolution API errors', async () => {
        const repositoryMock = makeRepositoryMock()
        repositoryMock.findById.mockResolvedValue({
            id: 'inst-1',
            userId: 'user-1',
            instanceName: 'my-instance'
        })
        const error = new Error('Evolution API down')
        const evolutionClientMock = makeEvolutionClientMock()
        evolutionClientMock.connectInstance.mockRejectedValue(error)
        const sut = new ConnectInstanceService(repositoryMock as any, evolutionClientMock as any)

        const result = await sut.execute('user-1', 'inst-1')

        expect(result).toBe(error)
    })
})