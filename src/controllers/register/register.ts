
import { Controller } from '../protocols/Controller'
import { MissingParamError } from '../errors/MissingFieldError'
import { IRegisterUserService } from '../../services/users/register/protocol'
import { UserAlreadyExists } from '../../services/errors/UserAlreadyExists'
import { DuplicatedRegister } from '../../repository/users/errors/duplicateRegister'

export class RegisterController implements Controller {

    constructor(private service: IRegisterUserService) {}

    async handle(request: any) {
        const { body } = request

        if (!body) {
            return {
                statusCode: 400,
                body: new MissingParamError('body')
            }
        }

        const fields = ["name", "cpf", "email", "password", "passwordConfirmation"]

        for(const field of fields) {
            if(!body[field]) {
                return {
                    statusCode: 400,
                    body:  new MissingParamError(`${field}`)
                }
            }
        }

        const result = await this.service.execute(body)

        if (result instanceof UserAlreadyExists) {
            return { statusCode: 400, body: result }
        }

        if(result instanceof DuplicatedRegister) { // Caso CPF ou email já existam no database, vai retornar um erro.
            return {statusCode: 400, body: result}
        }

        return { statusCode: 200, body: { message: "register created"} }
    }
}