import { Controller } from '../protocols/Controller'
import { SendMediaService } from '../../services/messages/sendMedia/service'
import { MissingParamError } from '../errors/MissingFieldError'
import { InstanceNotFound } from '../../services/errors/InstanceNotFound'
import { InstanceNotOwned } from '../../services/errors/InstanceNotOwned'

export class SendMediaController implements Controller {
    constructor(
        private readonly sendMediaService: SendMediaService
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

        const { to, url, caption, mimeType } = request.body
        if (!to) {
            return { statusCode: 400, body: new MissingParamError('to') }
        }
        if (!url) {
            return { statusCode: 400, body: new MissingParamError('url') }
        }

        const result = await this.sendMediaService.execute(userId, instanceId, to, {
            url,
            caption,
            mimeType
        })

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