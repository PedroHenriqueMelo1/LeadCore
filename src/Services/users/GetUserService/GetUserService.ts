import { PasswordProtection } from "../../../domain/providers/HashProvider"


export class GetUserService {
private PasswordProtection: PasswordProtection

  constructor(PasswordProtection: PasswordProtection) {
    this.PasswordProtection = PasswordProtection
  }

   async execute(loginData: any) {
        
    const {login} = loginData
  }
}