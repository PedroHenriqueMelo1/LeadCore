import { Controller } from '../../controllers/protocols/Controller'
import { DisconnectInstanceController } from '../../controllers/instances/disconnect'
import { DisconnectInstanceService } from '../../services/instances/disconnect/service'
import { makeInstanceRepository } from './makeInstanceRepository'
import { makeEvolutionClient } from './makeEvolutionClient'

export const makeDisconnectInstanceController = (): Controller => {
    const instanceRepository = makeInstanceRepository()
    const evolutionClient = makeEvolutionClient()
    const disconnectInstanceService = new DisconnectInstanceService(instanceRepository, evolutionClient)
    return new DisconnectInstanceController(disconnectInstanceService)
}