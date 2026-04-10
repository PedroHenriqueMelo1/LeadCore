import { PasswordProtection } from "../../../domain/providers/HashProvider"
import { UserDataDTO } from "../protocols/UserDataDTO"


export class GetUserService {
private PasswordProtection: PasswordProtection

  constructor(PasswordProtection: PasswordProtection) {
    this.PasswordProtection = PasswordProtection
  }

   async execute(loginData: UserDataDTO) {
        
    const {password} = loginData

     const passwordProtected = await this.PasswordProtection.hash(password)
  }
}