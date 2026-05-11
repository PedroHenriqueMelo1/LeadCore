export class EvolutionApiError extends Error {
    public readonly statusCode: number

    constructor(message: string, statusCode: number) {
        super(message)
        this.name = 'EvolutionApiError'
        this.statusCode = statusCode
    }
}