import { Controller } from '../protocols/Controller'
import { SendTextService } from '../../services/messages/sendText/service'
import { MissingParamError } from '../errors/MissingFieldError'
import { InstanceNotFound } from '../../services/errors/InstanceNotFound'
import { InstanceNotOwned } from '../../services/errors/InstanceNotOwned'

export class SendTextController implements Controller {
    constructor(
        private readonly sendTextService: SendTextService
    ) {}

    async handle(request: any) {
        if (!request.body) {
            return { statusCode: 400, body: new MissingParamError('body') }
        }

        const userId = request.headers?.userid
        if (!userId) {
            return { statusCode: 401, body: { error: 'Usuário não autenticado' } }
        }

        const instanceId = request.params?.id
        if (!instanceId) {
            return { statusCode: 400, body: { error: 'ID da instância não fornecido' } }
        }

        const { to, text } = request.body
        if (!to) {
            return { statusCode: 400, body: new MissingParamError('to') }
        }
        if (!text) {
            return { statusCode: 400, body: new MissingParamError('text') }
        }

        const result = await this.sendTextService.execute(userId, instanceId, to, text)

        if (result instanceof InstanceNotFound) {
            return { statusCode: 404, body: { error: result.message } }
        }

        if (result instanceof InstanceNotOwned) {
            return { statusCode: 403, body: { error: result.message } }
        }

        if (result instanceof Error) {
            return { statusCode: 500, body: { error: result.message } }
        }

        return { statusCode: 200, body: result }
    }
}