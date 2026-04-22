import { MissingParamError } from '../errors/MissingFieldError'
import { Controller } from '../protocols/Controller'
import { IAuthenticateUserService } from '../../services/users/protocols/IAuthenticateUserService'
import { QueryNotFound } from '../../services/errors/QueryNotFound'
import { PasswordDontMatch } from '../../services/errors/PasswordDontMatch'

export class LoginController implements Controller {

    constructor(private authenticateService: IAuthenticateUserService) {}

    async handle(request: any) {
        const { body } = request

        const fields = ['email', 'password']
        for (const field of fields) {
            if (!body[field]) {
                return { statusCode: 400, body: new MissingParamError(field) }
            }
        }

        const result = await this.authenticateService.execute({
            email: body.email,
            password: body.password
        })

        if (result instanceof QueryNotFound || result instanceof PasswordDontMatch) {
            return { statusCode: result instanceof QueryNotFound ? 404 : 401, body: result }
        }

        return { statusCode: 200, body: { token: result.token } }
    }
}