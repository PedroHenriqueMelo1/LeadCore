
import { EvolutionWebhookController } from "./evolution";
import { ProcessWebhookService } from "../../services/webhooks/process/service";
import { LeadRepository } from "../../repository/leads/repository";



describe('Evolution WebHook Controller', () => {


     test('Testing evo controller', async () => {
        const EvolutionController = new EvolutionWebhookController(new ProcessWebhookService(new LeadRepository)) // utilizando implementação conccreta
          

        const request = {body: {event: 'messages.upsrt'}}

        const {body} = await EvolutionController.handle(request)



            expect((body as {received: boolean}).received).toBe(true)

     })
   
})