export class UserAlreadyExists extends Error {
    constructor(uid: string) {
        super(`A Register with Email already exists: UID: ${uid}`)
        this.name = 'UserAlreadyExists'
    }
}