import { LoginController } from "../../controllers/Login/login"
import { Controller } from "../../controllers/protocols/Controller"
import { AuthenticateUserService } from "../../services/users/authenticate/service"
import { BcryptAdapter } from "../../infra/bcrypt/bcrypt"
import { UserRepository } from "../../repository/users/Repository"
import { AcessSignerCredentials } from "../../infra/jwt/jwt"



export const  makeLoginController = (): Controller => {
    const userRepository = new UserRepository()
    const acessSignerCredentials = new AcessSignerCredentials()
    const bcryptAdapter = new BcryptAdapter()
    const authenticateUserService = new AuthenticateUserService(bcryptAdapter, userRepository, acessSignerCredentials)
    const loginController = new LoginController(authenticateUserService)

    return loginController
}