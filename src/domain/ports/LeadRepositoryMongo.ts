
export interface LeadSession {
    remoteJid: string, 
    step: number,
    instance: string,
    data: {
        out_messages: string[] , // <- mensagens que foram enviadas
        in_messages: string[] , // <- mensagens que foram recebidas
    }
}

export interface LeadRepositoryMongo {
     findLeadSession(remoteJid: string, instance: string): Promise<LeadSession | Error>

     createLeadSession(remoteJid: string, instance: string): Promise<boolean | null | Error>

     deleteLeadSession(remoteJid: string, instance: string): Promise<boolean | Error>

     updateMessages(remoteJid: string, instance: string, message: string, direction: 'OUT' | 'IN'): Promise<boolean | Error>

     updateStep(remoteJid: string, instance: string, message: string): Promise<boolean | Error>
    
}