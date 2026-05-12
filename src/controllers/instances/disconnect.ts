import { Controller } from '../protocols/Controller'
import { DisconnectInstanceService } from '../../services/instances/disconnect/service'
import { InstanceNotFound } from '../../services/errors/InstanceNotFound'
import { InstanceNotOwned } from '../../services/errors/InstanceNotOwned'

export class DisconnectInstanceController implements Controller {
    constructor(
        private readonly disconnectInstanceService: DisconnectInstanceService
    ) {}

    async handle(request: any) {
        const userId = request.headers?.userid
        if (!userId) {
            return { statusCode: 401, body: { error: 'Usuário não autenticado' } }
        }

        const instanceId = request.params?.id
        if (!instanceId) {
            return { statusCode: 400, body: { error: 'ID da instância não fornecido' } }
        }

        const result = await this.disconnectInstanceService.execute(userId, instanceId)

        if (result instanceof InstanceNotFound) {
            return { statusCode: 404, body: { error: result.message } }
        }

        if (result instanceof InstanceNotOwned) {
            return { statusCode: 403, body: { error: result.message } }
        }

        return { statusCode: 200, body: result }
    }
}