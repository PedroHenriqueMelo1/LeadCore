import { CredentialSignerPort } from "../../domain/ports/CredentialAcessSigner";
import  jwt  from "jsonwebtoken";
export class AcessSignerCredentials implements CredentialSignerPort {

    
    
    async sign(userId: string): string {
        return jwt.sign(userId, )
    }
}