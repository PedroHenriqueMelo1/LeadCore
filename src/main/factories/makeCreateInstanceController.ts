import { Controller } from '../../controllers/protocols/Controller'
import { CreateInstanceController } from '../../controllers/instances/create'
import { CreateInstanceService } from '../../services/instances/create/service'
import { makeInstanceRepository } from './makeInstanceRepository'
import { makeEvolutionClient } from './makeEvolutionClient'

export const makeCreateInstanceController = (): Controller => {
    const instanceRepository = makeInstanceRepository()
    const evolutionClient = makeEvolutionClient()
    const createInstanceService = new CreateInstanceService(instanceRepository, evolutionClient)
    return new CreateInstanceController(createInstanceService)
}