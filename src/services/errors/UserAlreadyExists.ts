export class UserAlreadyExists extends Error {
    constructor(Email: string) {
        super(`A Register with Email already exists: ${Email}`)
        this.name = 'UserAlreadyExists'
    }
}