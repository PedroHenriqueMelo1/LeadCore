import { Controller } from '../../controllers/protocols/Controller'
import { ConnectInstanceController } from '../../controllers/instances/connect'
import { ConnectInstanceService } from '../../services/instances/connect/service'
import { makeInstanceRepository } from './makeInstanceRepository'
import { makeEvolutionClient } from './makeEvolutionClient'

export const makeConnectInstanceController = (): Controller => {
    const instanceRepository = makeInstanceRepository()
    const evolutionClient = makeEvolutionClient()
    const connectInstanceService = new ConnectInstanceService(instanceRepository, evolutionClient)
    return new ConnectInstanceController(connectInstanceService)
}