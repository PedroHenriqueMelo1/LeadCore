export class DuplicateEmailError extends Error {
    constructor(email: string) {
        super(`Email ${email} already registered`)
        this.name = 'DuplicateEmailError'
    }
}
