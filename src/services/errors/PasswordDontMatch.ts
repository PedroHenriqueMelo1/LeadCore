export class PasswordDontMatch extends Error {
    constructor() {
        super('Password does not match')
        this.name = 'PasswordDontMatch'
    }
}