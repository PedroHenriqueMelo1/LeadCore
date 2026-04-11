export class QueryNotFound extends Error {
    constructor(Register: string) {
        super(`Register not found ${Register}`)
        this.name = 'QueryNotFound'
    }
}