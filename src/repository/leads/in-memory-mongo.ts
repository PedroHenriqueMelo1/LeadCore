import { register } from "node:module";
import { LeadRepositoryMongo, LeadSession } from "../../domain/ports/LeadRepositoryMongo";


export  class LeadRepositoryMongoMemory implements LeadRepositoryMongo {
    private readonly memoryLead: LeadSession[]  = [{remoteJid: 'test', step: 0, instance: 'testando', data: {in_messages: ["Olá"], out_messages: ["Tudo bem"]}}]

    
    createLeadSession(remoteJid: string, instance: string): Promise<boolean | null | Error> {
        const response = this.memoryLead.push({remoteJid: remoteJid, step: 0, instance: instance, data: {in_messages: [], out_messages: []}})
       
        if(!response) {
            return Promise.resolve(new Error)
        }
 
        return Promise.resolve(true)
    }

    findLeadSession(remoteJid: string, instance: string): Promise<LeadSession | Error> {
        const response = this.memoryLead.find((register) => register.remoteJid == remoteJid) 

        if(!response) return Promise.resolve(new Error)
       
         return Promise.resolve(response)
    }

    
    deleteLeadSession(remoteJid: string, instance: string): Promise<boolean | Error> {
        const response = this.memoryLead.filter((register) => register.remoteJid !== remoteJid) 

        if(!response) {
            return Promise.resolve(new Error)
        }
  
        return Promise.resolve(true)

    }


    updateMessages(remoteJid: string, instance: string, message: string, direction: "OUT" | "IN"): Promise<boolean | Error> {
        
       const response = this.memoryLead.find((register => register.remoteJid == remoteJid))

       if(!response) {
         return Promise.resolve(new Error)
       }

       if(direction == "IN") {
        response.data.in_messages.push(message)
       }
       else {
        response.data.out_messages.push(message)
       }

       return Promise.resolve(true)
    }


    updateStep(remoteJid: string, instance: string, message: string): Promise<boolean | Error> {
             const response = this.memoryLead.find((register => register.remoteJid == remoteJid))

       if(!response) {
         return Promise.resolve(new Error)
       }


        response.step++

        return Promise.resolve(true)
    }
}