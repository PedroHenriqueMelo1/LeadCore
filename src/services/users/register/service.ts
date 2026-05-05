import { UserEntity } from '../../../domain/User/user'
import { UserInput } from '../../../domain/User/protocol'
import { IUserRepository } from '../../../repository/users/protocols/contract.ts'
import { PasswordProtection } from '../../../domain/providers/PasswordProtection'
import { IRegisterUserService, RegisterResult } from './protocol'
import { UserAlreadyExists } from '../../errors/UserAlreadyExists.ts'

export class RegisterUserService implements IRegisterUserService {
    constructor(
        private repository: IUserRepository,
        private passwordHasher: PasswordProtection
    ) {}

    async execute(data: UserInput): Promise<RegisterResult> {
        const userResult = UserEntity.create(data)

        if (userResult instanceof Error) {
            return userResult
        }

        const existing = await this.repository.findRegisterbylogin({ email: data.email })
        if (existing) {
           return new UserAlreadyExists(existing.userId)
        }


        const hashedPassword = await this.passwordHasher.hash(data.password)


        const result = await this.repository.create(userResult, hashedPassword)

        if(result instanceof Error ) {

            return result
        }
    
        return userResult
      }
}