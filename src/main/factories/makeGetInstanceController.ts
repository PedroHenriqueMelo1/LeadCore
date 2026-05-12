import { Controller } from '../../controllers/protocols/Controller'
import { GetInstanceController } from '../../controllers/instances/get'
import { GetInstanceService } from '../../services/instances/get/service'
import { makeInstanceRepository } from './makeInstanceRepository'
import { makeEvolutionClient } from './makeEvolutionClient'

export const makeGetInstanceController = (): Controller => {
    const instanceRepository = makeInstanceRepository()
    const evolutionClient = makeEvolutionClient()
    const getInstanceService = new GetInstanceService(instanceRepository, evolutionClient)
    return new GetInstanceController(getInstanceService)
}