import { Controller } from '../protocols/Controller'
import { CreateInstanceService } from '../../services/instances/create/service'
import { MissingParamError } from '../errors/MissingFieldError'
import { InstanceLimitReached } from '../../services/errors/InstanceLimitReached'

export class CreateInstanceController implements Controller {
    constructor(
        private readonly createInstanceService: CreateInstanceService
    ) {}

    async handle(request: any) {
        if (!request.body) {
            return { statusCode: 400, body: new MissingParamError('body') }
        }

        const { instanceName } = request.body
        if (!instanceName) {
            return { statusCode: 400, body: new MissingParamError('instanceName') }
        }

        const userId = request.headers?.userid
        if (!userId) {
            return { statusCode: 401, body: { error: 'Usuário não autenticado' } }
        }

        const result = await this.createInstanceService.execute(userId, instanceName)

        if (result instanceof InstanceLimitReached) {
            return { statusCode: 400, body: { error: result.message } }
        }

        if (result instanceof Error) {
            return { statusCode: 500, body: { error: result.message } }
        }

        return { statusCode: 201, body: result }
    }
}