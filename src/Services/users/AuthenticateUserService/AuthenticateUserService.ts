import { PasswordProtection } from "../../../domain/providers/PasswordProtection"
import {userRepository} from '../../../repository/users/protocols/UserRepository'
import { UserDataDTO } from "../protocols/UserDataDTO"


export class AuthenticateUserService {
// private PasswordProtection: PasswordProtection
private repository: userRepository

  constructor(UserRepository: userRepository) {
   // this.PasswordProtection = PasswordProtection
    this.repository = UserRepository
  }

   async execute(loginData: UserDataDTO) {
        
      const {password, login} = loginData

      const consult_result = await this.repository.fidnregisterbylogin(login)

      
      if(!consult_result) {

        return new Error("Not found")
      }
  }
}