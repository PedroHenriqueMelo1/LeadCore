import { Controller } from '../protocols/Controller'
import { ListInstancesService } from '../../services/instances/list/service'

export class ListInstancesController implements Controller {
    constructor(
        private readonly listInstancesService: ListInstancesService
    ) {}

    async handle(request: any) {
        const userId = request.headers?.userid
        if (!userId) {
            return { statusCode: 401, body: { error: 'Usuário não autenticado' } }
        }

        const instances = await this.listInstancesService.execute(userId)

        return { statusCode: 200, body: instances }
    }
}