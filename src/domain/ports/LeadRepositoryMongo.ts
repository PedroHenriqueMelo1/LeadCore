
export interface LeadRepositoryMongo {
     findByRemoteJid(remoteJid: string): Promise<any>


     create(remoteJid: string, instance: string): Promise<any>

     
     delete(remoteJid: string, instance: string): Promise<any>
     

     alterByjid(remoteJid: string, instace: string): Promise<any>
    
}