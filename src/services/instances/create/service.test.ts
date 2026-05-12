import { CreateInstanceService } from './service'
import { InstanceLimitReached } from '../../errors/InstanceLimitReached'
import { IInstanceRepository } from '../../../domain/ports/InstanceRepository'
import { IEvolutionClient } from '../../../domain/ports/EvolutionClient'

const makeRepositoryMock = () => ({
    create: jest.fn(),
    findByUser: jest.fn(),
    findById: jest.fn(),
    findByNameAndUser: jest.fn().mockResolvedValue(null),
    countByUser: jest.fn().mockResolvedValue(0),
    delete: jest.fn(),
    updateStatus: jest.fn()
})

const makeEvolutionClientMock = () => ({
    createInstance: jest.fn(),
    getInstance: jest.fn(),
    deleteInstance: jest.fn(),
    connectInstance: jest.fn(),
    disconnectInstance: jest.fn(),
    restartInstance: jest.fn(),
    sendText: jest.fn(),
    sendMedia: jest.fn()
})

describe('CreateInstanceService', () => {
    describe('Instance limit', () => {
        test('should return InstanceLimitReached when user reached limit', async () => {
            const repositoryMock = makeRepositoryMock()
            repositoryMock.countByUser.mockResolvedValue(3)
            const evolutionClientMock = makeEvolutionClientMock()
            const sut = new CreateInstanceService(repositoryMock as any, evolutionClientMock as any, 3)

            const result = await sut.execute('user-1', 'new-instance')

            expect(result).toBeInstanceOf(InstanceLimitReached)
            expect(evolutionClientMock.createInstance).not.toHaveBeenCalled()
        })

        test('should return InstanceLimitReached when instance name already exists for user', async () => {
            const repositoryMock = makeRepositoryMock()
            repositoryMock.findByNameAndUser.mockResolvedValue({ id: '1', userId: 'user-1', instanceName: 'existing', status: 'connected' })
            const evolutionClientMock = makeEvolutionClientMock()
            const sut = new CreateInstanceService(repositoryMock as any, evolutionClientMock as any, 3)

            const result = await sut.execute('user-1', 'existing')

            expect(result).toBeInstanceOf(InstanceLimitReached)
        })
    })

    describe('Successful creation', () => {
        test('should create instance in Evolution API and persist locally', async () => {
            const repositoryMock = makeRepositoryMock()
            repositoryMock.countByUser.mockResolvedValue(1)
            repositoryMock.create.mockResolvedValue({
                id: 'local-1',
                userId: 'user-1',
                instanceName: 'my-instance',
                status: 'pending'
            })

            const evolutionClientMock = makeEvolutionClientMock()
            evolutionClientMock.createInstance.mockResolvedValue({
                instanceName: 'my-instance',
                status: 'created'
            })

            const sut = new CreateInstanceService(repositoryMock as any, evolutionClientMock as any, 3)

            const result = await sut.execute('user-1', 'my-instance')

            expect(evolutionClientMock.createInstance).toHaveBeenCalledWith('my-instance')
            expect(repositoryMock.create).toHaveBeenCalledWith(
                'user-1',
                'my-instance',
                { instanceName: 'my-instance', status: 'created' }
            )
            expect(result).toEqual({
                id: 'local-1',
                instanceName: 'my-instance',
                status: 'pending',
                evolutionData: { instanceName: 'my-instance', status: 'created' }
            })
        })
    })

    describe('Evolution API error propagation', () => {
        test('should return error when Evolution API fails', async () => {
            const repositoryMock = makeRepositoryMock()
            repositoryMock.countByUser.mockResolvedValue(0)

            const error = new Error('Evolution API down')
            const evolutionClientMock = makeEvolutionClientMock()
            evolutionClientMock.createInstance.mockRejectedValue(error)

            const sut = new CreateInstanceService(repositoryMock as any, evolutionClientMock as any, 3)

            const result = await sut.execute('user-1', 'my-instance')

            expect(result).toBe(error)
            expect(repositoryMock.create).not.toHaveBeenCalled()
        })
    })
})