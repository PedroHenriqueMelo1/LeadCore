
import { Controller } from '../protocols/Controller'
import { MissingParamError } from '../errors/MissingFieldError'

export class RegisterController implements Controller {

    constructor() {}

    async handle(request: any) {
        const { body } = request

        const fields = ["name", "cpf", "email", "password", "passwordConfirmation"]

        for(const field of fields) {
            if(!body[field]) {
                return {
                    statusCode: 400,
                    body:  new MissingParamError(`${field}`)
                }
            }
        }

         



        return { statusCode: 200, body: { message: "register created"} }
    }
}