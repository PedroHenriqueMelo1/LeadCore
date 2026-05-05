export class DuplicatedRegister extends Error {
    constructor(value: string) {
        super(`Any ${value} unic already registered`)
        this.name = 'DuplicateRegister'
    }
}
