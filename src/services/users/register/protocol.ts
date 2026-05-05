import { UserInput } from '../../../domain/User/protocol'
import { UserEntity } from '../../../domain/User/user'
import { InvalidEmailError } from '../../../domain/User/email'
import { InvalidNameError } from '../../../domain/User/name'

export type RegisterResult = UserEntity | InvalidEmailError | InvalidNameError

export interface IRegisterUserService {
    execute(data: UserInput): Promise<RegisterResult>
}