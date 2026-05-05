import { RegisterController } from "../../controllers/register/register"
import { Controller } from "../../controllers/protocols/Controller"
import { BcryptAdapter } from "../../infra/bcrypt/bcrypt"
import { UserRepository } from "../../repository/users/Repository"
import { RegisterUserService } from "../../services/users/register/service"


export const  makeRegisterController = (): Controller => {
    const userRepository = new UserRepository()
    const bcryptAdapter = new BcryptAdapter()
    const registerUserService = new RegisterUserService(userRepository, bcryptAdapter)
    const registerController = new RegisterController(registerUserService)

    return registerController
}