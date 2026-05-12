import { IInstanceRepository } from '../../domain/ports/InstanceRepository'

export class InstanceRepositoryInMemory implements IInstanceRepository {
    private instances: Map<string, any> = new Map()
    private nextId = 1

    async create(userId: string, instanceName: string, evolutionData: object) {
        const id = String(this.nextId++)
        const record = {
            id,
            userId,
            instanceName,
            phoneNumber: null,
            status: 'pending',
            evolutionData,
            createdAt: new Date(),
            updatedAt: new Date()
        }
        this.instances.set(id, record)
        return { id, userId, instanceName, status: 'pending' }
    }

    async findByUser(userId: string) {
        return Array.from(this.instances.values())
            .filter(i => i.userId === userId)
            .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
    }

    async findById(id: string) {
        return this.instances.get(id) || null
    }

    async findByNameAndUser(userId: string, instanceName: string) {
        return Array.from(this.instances.values()).find(
            i => i.userId === userId && i.instanceName === instanceName
        ) || null
    }

    async countByUser(userId: string) {
        return Array.from(this.instances.values()).filter(i => i.userId === userId).length
    }

    async delete(id: string) {
        this.instances.delete(id)
    }

    async updateStatus(id: string, status: string) {
        const instance = this.instances.get(id)
        if (instance) {
            instance.status = status
            instance.updatedAt = new Date()
        }
    }
}