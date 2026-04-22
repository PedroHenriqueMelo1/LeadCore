export class PasswordDontMatch extends Error {
    constructor(args: string) {
        super(`Password don't match ${args}`)
        this.name = 'PasswordDontMatch'
    }
}