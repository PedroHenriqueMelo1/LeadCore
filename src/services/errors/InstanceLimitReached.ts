export class InstanceLimitReached extends Error {
    constructor(limit: number) {
        super(`Limite de instâncias atingido (máximo: ${limit})`)
        this.name = 'InstanceLimitReached'
    }
}