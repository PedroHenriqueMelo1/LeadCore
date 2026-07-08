
import { EvolutionWebhookController } from "./evolution";
import { ProcessWebhookService } from "../../services/webhooks/process/service";
import { LeadRepository } from "../../repository/leads/repository";



describe('Evolution WebHook Controller', () => {
 const EvolutionController = new EvolutionWebhookController(new ProcessWebhookService(new LeadRepository)) 

     test('Early Return if event is different of message.upsert', async () => {

          

        const request = {body: {event: 'messages.upert', data: {key: '5511910937039@s.whatsapp.net'}, instance: 'Pedro'}}

        const {body} = await EvolutionController.handle(request)



            expect((body as {action: string}).action).toBe('ignored')
  

     })
   
     


})