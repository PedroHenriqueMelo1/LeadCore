import { Controller } from '../protocols/Controller'
import { ConnectInstanceService } from '../../services/instances/connect/service'
import { InstanceNotFound } from '../../services/errors/InstanceNotFound'
import { InstanceNotOwned } from '../../services/errors/InstanceNotOwned'

export class ConnectInstanceController implements Controller {
    constructor(
        private readonly connectInstanceService: ConnectInstanceService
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

        const result = await this.connectInstanceService.execute(userId, instanceId)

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