import { PasswordProtection } from "../../../domain/providers/PasswordProtection"
import {userRepository} from '../../../repository/users/protocols/UserRepository'
import { UserDataDTO } from "../protocols/UserDataDTO"
import { QueryNotFound } from "../../errors/QueryNotFound"
import { PasswordDontMatch } from "../../errors/PasswordDontMatch"

export class AuthenticateUserService {
private PasswordProtection: PasswordProtection
private repository: userRepository

  constructor(PasswordProtection: PasswordProtection, UserRepository: userRepository) {
    this.PasswordProtection = PasswordProtection
    this.repository = UserRepository
  }

   async execute(loginData: UserDataDTO) {
        
      const {password, login} = loginData

      const consult_result = await this.repository.findregisterbylogin(login)


      if(!consult_result) {

        return new QueryNotFound("Not found")
      }

      const password_compare = await this.PasswordProtection.compare(password, consult_result.password)

        if(!password_compare) {

          return new PasswordDontMatch("Password doesn't match")
        }

        

        return {
          ok: true
        }

  }
}