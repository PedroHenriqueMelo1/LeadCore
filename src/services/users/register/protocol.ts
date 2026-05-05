import { UserInput } from '../../../domain/User/protocol'
import { UserEntity } from '../../../domain/User/user'
import { InvalidEmailError } from '../../../domain/User/email'
import { InvalidNameError } from '../../../domain/User/name'
import { DuplicatedRegister } from '../../../repository/users/errors/duplicateRegister'

export type RegisterResult = UserEntity | InvalidEmailError | InvalidNameError | DuplicatedRegister

export interface IRegisterUserService {
    execute(data: UserInput): Promise<RegisterResult>
}