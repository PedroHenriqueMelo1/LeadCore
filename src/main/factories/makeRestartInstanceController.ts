import { Controller } from '../../controllers/protocols/Controller'
import { RestartInstanceController } from '../../controllers/instances/restart'
import { RestartInstanceService } from '../../services/instances/restart/service'
import { makeInstanceRepository } from './makeInstanceRepository'
import { makeEvolutionClient } from './makeEvolutionClient'

export const makeRestartInstanceController = (): Controller => {
    const instanceRepository = makeInstanceRepository()
    const evolutionClient = makeEvolutionClient()
    const restartInstanceService = new RestartInstanceService(instanceRepository, evolutionClient)
    return new RestartInstanceController(restartInstanceService)
}