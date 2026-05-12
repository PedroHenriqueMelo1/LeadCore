import { Controller } from '../../controllers/protocols/Controller'
import { DeleteInstanceController } from '../../controllers/instances/delete'
import { DeleteInstanceService } from '../../services/instances/delete/service'
import { makeInstanceRepository } from './makeInstanceRepository'
import { makeEvolutionClient } from './makeEvolutionClient'

export const makeDeleteInstanceController = (): Controller => {
    const instanceRepository = makeInstanceRepository()
    const evolutionClient = makeEvolutionClient()
    const deleteInstanceService = new DeleteInstanceService(instanceRepository, evolutionClient)
    return new DeleteInstanceController(deleteInstanceService)
}