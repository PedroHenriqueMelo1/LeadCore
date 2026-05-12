export class InstanceNotOwned extends Error {
    constructor() {
        super('Esta instância não pertence a este usuário')
        this.name = 'InstanceNotOwned'
    }
}