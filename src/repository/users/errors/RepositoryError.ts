export class RepositoryError extends Error {
    constructor(operation: string, originalError?: string) {
        super(`Repository error during ${operation}: ${originalError || 'unknown'}`)
        this.name = 'RepositoryError'
    }
}