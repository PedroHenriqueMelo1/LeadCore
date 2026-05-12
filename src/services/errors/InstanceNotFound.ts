export class InstanceNotFound extends Error {
    constructor(id: string) {
        super(`Instância não encontrada: ${id}`)
        this.name = 'InstanceNotFound'
    }
}