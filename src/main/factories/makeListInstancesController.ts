import { Controller } from '../../controllers/protocols/Controller'
import { ListInstancesController } from '../../controllers/instances/list'
import { ListInstancesService } from '../../services/instances/list/service'
import { makeInstanceRepository } from './makeInstanceRepository'

export const makeListInstancesController = (): Controller => {
    const instanceRepository = makeInstanceRepository()
    const listInstancesService = new ListInstancesService(instanceRepository)
    return new ListInstancesController(listInstancesService)
}