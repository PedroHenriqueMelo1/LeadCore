import { IUserRepository } from './protocols/contract.ts'
import { UserDataToQuery } from './protocols/query-data.ts'
import { UserEntity } from '../../domain/User/user.ts'

type User = {
    email: string
    hashedPassword: string
    userId: string
}

export class UserRepositoryInMemory implements IUserRepository {
    private users: User[] = [{
        email: 'pepe@gmail.com',
        hashedPassword: '$2b$10$8B4kxizUr2qeNEMcykf2e.Vl4irg5E0OWdBqeWAyQJfY.rCcaqu5S',
        userId: 'user_id_fake'
    }]

    findRegisterbylogin(data: UserDataToQuery) {
        const userFound = this.users.find(user => user.email === data.email)
        return Promise.resolve(userFound ? { userId: userFound.userId, hashedPassword: userFound.hashedPassword } : null)
    }

    create(user: UserEntity, hashedPassword: string) {
        const newUser: User = {
            email: user.email.value,
            hashedPassword,
            userId: `user_${this.users.length + 1}_fake`
        }
        this.users.push(newUser)
        return Promise.resolve({ userId: newUser.userId })
    }
}