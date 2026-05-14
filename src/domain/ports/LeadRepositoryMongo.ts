
export interface LeadSession {
    remoteJid: string, 
    step: string,
    instance: string,
    data: {
        out_messages: [string], // <- mensagens que foram enviadas
        in_messages: [string], // <- mensagens que foram recebidas
    }
}

export interface LeadRepositoryMongo {
     findByRemoteJid(remoteJid: string): Promise<LeadSession | null>


     create(remoteJid: string, instance: string): Promise<boolean | null | Error>

     
     delete(remoteJid: string, instance: string): Promise<boolean | Error>


     alterByJid(remoteJid: string, instace: string): Promise<boolean | Error>
    
}