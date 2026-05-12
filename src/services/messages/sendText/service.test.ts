import { SendTextService } from './service'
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
    sendText: jest.fn(),
    createInstance: jest.fn(),
    getInstance: jest.fn(),
    deleteInstance: jest.fn(),
    connectInstance: jest.fn(),
    disconnectInstance: jest.fn(),
    restartInstance: jest.fn(),
    sendMedia: jest.fn()
})

describe('SendTextService', () => {
    test('should return InstanceNotFound when instance does not exist', async () => {
        const repositoryMock = makeRepositoryMock()
        repositoryMock.findById.mockResolvedValue(null)
        const evolutionClientMock = makeEvolutionClientMock()
        const sut = new SendTextService(repositoryMock as any, evolutionClientMock as any)

        const result = await sut.execute('user-1', 'inst-404', '5521999999999', 'Hello')

        expect(result).toBeInstanceOf(InstanceNotFound)
        expect(evolutionClientMock.sendText).not.toHaveBeenCalled()
    })

    test('should return InstanceNotOwned when instance belongs to another user', async () => {
        const repositoryMock = makeRepositoryMock()
        repositoryMock.findById.mockResolvedValue({
            id: 'inst-1',
            userId: 'other-user',
            instanceName: 'my-instance'
        })
        const evolutionClientMock = makeEvolutionClientMock()
        const sut = new SendTextService(repositoryMock as any, evolutionClientMock as any)

        const result = await sut.execute('user-1', 'inst-1', '5521999999999', 'Hello')

        expect(result).toBeInstanceOf(InstanceNotOwned)
        expect(evolutionClientMock.sendText).not.toHaveBeenCalled()
    })

    test('should send text via Evolution and return message data', async () => {
        const repositoryMock = makeRepositoryMock()
        repositoryMock.findById.mockResolvedValue({
            id: 'inst-1',
            userId: 'user-1',
            instanceName: 'my-instance'
        })
        const evolutionClientMock = makeEvolutionClientMock()
        evolutionClientMock.sendText.mockResolvedValue({ messageId: 'msg-123' })
        const sut = new SendTextService(repositoryMock as any, evolutionClientMock as any)

        const result = await sut.execute('user-1', 'inst-1', '5521999999999', 'Hello!')

        expect(evolutionClientMock.sendText).toHaveBeenCalledWith('my-instance', '5521999999999', 'Hello!')
        expect(result).toEqual({
            instanceId: 'inst-1',
            instanceName: 'my-instance',
            to: '5521999999999',
            messageId: 'msg-123'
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
        evolutionClientMock.sendText.mockRejectedValue(error)
        const sut = new SendTextService(repositoryMock as any, evolutionClientMock as any)

        const result = await sut.execute('user-1', 'inst-1', '5521999999999', 'Hello')

        // The error propagates unwrapped from the service (async method rejects)
        expect(result).toBe(error)
    })
})