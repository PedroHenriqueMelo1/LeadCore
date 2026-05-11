export interface IInstanceRepository {
    create(userId: string, instanceName: string, evolutionData: object): Promise<{ id: string; userId: string; instanceName: string; status: string }>
    findByUser(userId: string): Promise<Array<{ id: string; userId: string; instanceName: string; phoneNumber: string; status: string; evolutionData: object; createdAt: Date; updatedAt: Date }>>
    findById(id: string): Promise<{ id: string; userId: string; instanceName: string; phoneNumber: string; status: string; evolutionData: object; createdAt: Date; updatedAt: Date } | null>
    findByNameAndUser(userId: string, instanceName: string): Promise<{ id: string; userId: string; instanceName: string; status: string } | null>
    countByUser(userId: string): Promise<number>
    delete(id: string): Promise<void>
    updateStatus(id: string, status: string): Promise<void>
}