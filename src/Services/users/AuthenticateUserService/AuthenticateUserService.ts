import { PasswordProtection } from "../../../domain/providers/HashProvider"
import { UserDataDTO } from "../protocols/UserDataDTO"


export class AuthenticateUserService {
private PasswordProtection: PasswordProtection

  constructor(PasswordProtection: PasswordProtection) {
    this.PasswordProtection = PasswordProtection
  }

   async execute(loginData: UserDataDTO) {
        
    const {password, login} = loginData

    

    

  }
}