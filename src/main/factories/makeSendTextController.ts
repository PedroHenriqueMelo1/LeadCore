import { Controller } from '../../controllers/protocols/Controller'
import { SendTextController } from '../../controllers/messages/sendText'
import { SendTextService } from '../../services/messages/sendText/service'
import { makeInstanceRepository } from './makeInstanceRepository'
import { makeEvolutionClient } from './makeEvolutionClient'

export const makeSendTextController = (): Controller => {
    const instanceRepository = makeInstanceRepository()
    const evolutionClient = makeEvolutionClient()
    const sendTextService = new SendTextService(instanceRepository, evolutionClient)
    return new SendTextController(sendTextService)
}