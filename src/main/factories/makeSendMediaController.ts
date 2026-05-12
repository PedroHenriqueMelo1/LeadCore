import { Controller } from '../../controllers/protocols/Controller'
import { SendMediaController } from '../../controllers/messages/sendMedia'
import { SendMediaService } from '../../services/messages/sendMedia/service'
import { makeInstanceRepository } from './makeInstanceRepository'
import { makeEvolutionClient } from './makeEvolutionClient'

export const makeSendMediaController = (): Controller => {
    const instanceRepository = makeInstanceRepository()
    const evolutionClient = makeEvolutionClient()
    const sendMediaService = new SendMediaService(instanceRepository, evolutionClient)
    return new SendMediaController(sendMediaService)
}