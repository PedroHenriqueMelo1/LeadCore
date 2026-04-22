import { PasswordProtection } from "../../../domain/providers/PasswordProtection.ts"
import {IUserRepository} from '../../../repository/users/protocols/contract.ts'
import { LoginRequest } from "../protocols/LoginRequestData.ts"
import { QueryNotFound } from "../../errors/QueryNotFound.ts"
import { PasswordDontMatch } from "../../errors/PasswordDontMatch.ts"

export class AuthenticateUserService {
private passwordProtection: PasswordProtection
private repository: IUserRepository

  constructor(passwordProtection: PasswordProtection, userRepository: IUserRepository) {
    this.passwordProtection = passwordProtection
    this.repository = userRepository
  }

   async execute(data: LoginRequest) {
        
      const {password, email} = data

      const consultResult = await this.repository.findRegisterbylogin({email})

      console.log(`Resultado da chamada do database ${JSON.stringify(consultResult, null, 2)}`)

    
          if(!consultResult?.hashedPassword) {


        return new QueryNotFound(`${email}`)
      }


        const {hashedPassword, userId} =  consultResult


  
      

      console.log(`Paramêtro senha: ${password} Paramêtro senha hasheada: ${hashedPassword}`)

      const passwordCompare = await this.passwordProtection.compare(password, hashedPassword)

        if(!passwordCompare) {

          return new PasswordDontMatch("Password doesn't match")
        }

        

        return {
          ok: true
        }

  }
}