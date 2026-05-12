import { DeleteInstanceService } from './service'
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
    deleteInstance: jest.fn(),
    createInstance: jest.fn(),
    getInstance: jest.fn(),
    connectInstance: jest.fn(),
    disconnectInstance: jest.fn(),
    restartInstance: jest.fn(),
    sendText: jest.fn(),
    sendMedia: jest.fn()
})

describe('DeleteInstanceService', () => {
    test('should return InstanceNotFound when instance does not exist', async () => {
        const repositoryMock = makeRepositoryMock()
        repositoryMock.findById.mockResolvedValue(null)
        const evolutionClientMock = makeEvolutionClientMock()
        const sut = new DeleteInstanceService(repositoryMock as any, evolutionClientMock as any)

        const result = await sut.execute('user-1', 'inst-404')

        expect(result).toBeInstanceOf(InstanceNotFound)
        expect(evolutionClientMock.deleteInstance).not.toHaveBeenCalled()
        expect(repositoryMock.delete).not.toHaveBeenCalled()
    })

    test('should return InstanceNotOwned when instance belongs to another user', async () => {
        const repositoryMock = makeRepositoryMock()
        repositoryMock.findById.mockResolvedValue({
            id: 'inst-1',
            userId: 'other-user',
            instanceName: 'my-instance'
        })
        const evolutionClientMock = makeEvolutionClientMock()
        const sut = new DeleteInstanceService(repositoryMock as any, evolutionClientMock as any)

        const result = await sut.execute('user-1', 'inst-1')

        expect(result).toBeInstanceOf(InstanceNotOwned)
        expect(evolutionClientMock.deleteInstance).not.toHaveBeenCalled()
        expect(repositoryMock.delete).not.toHaveBeenCalled()
    })

    test('should delete from Evolution and local DB and return success', async () => {
        const repositoryMock = makeRepositoryMock()
        repositoryMock.findById.mockResolvedValue({
            id: 'inst-1',
            userId: 'user-1',
            instanceName: 'my-instance'
        })
        const evolutionClientMock = makeEvolutionClientMock()
        const sut = new DeleteInstanceService(repositoryMock as any, evolutionClientMock as any)

        const result = await sut.execute('user-1', 'inst-1')

        expect(evolutionClientMock.deleteInstance).toHaveBeenCalledWith('my-instance')
        expect(repositoryMock.delete).toHaveBeenCalledWith('inst-1')
        expect(result).toEqual({ deleted: true })
    })

    test('should delete from local DB even when Evolution API fails', async () => {
        const repositoryMock = makeRepositoryMock()
        repositoryMock.findById.mockResolvedValue({
            id: 'inst-1',
            userId: 'user-1',
            instanceName: 'my-instance'
        })
        const evolutionClientMock = makeEvolutionClientMock()
        evolutionClientMock.deleteInstance.mockRejectedValue(new Error('Evolution down'))
        const sut = new DeleteInstanceService(repositoryMock as any, evolutionClientMock as any)

        const result = await sut.execute('user-1', 'inst-1')

        expect(evolutionClientMock.deleteInstance).toHaveBeenCalledWith('my-instance')
        expect(repositoryMock.delete).toHaveBeenCalledWith('inst-1')
        expect(result).toEqual({ deleted: true })
    })
})