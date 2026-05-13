export interface ILeadRepository {
    findByRemoteJid(remoteJid: string): Promise<{
        id: string
        remoteJid: string
        instanceName: string
        status: string
        createdAt: Date
        updatedAt: Date
    } | null>
    create(remoteJid: string, instanceName: string, status: string): Promise<{
        id: string
        remoteJid: string
        instanceName: string
        status: string
    }>
    updateStatus(id: string, status: string): Promise<void>
}