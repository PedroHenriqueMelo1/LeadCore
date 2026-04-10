import bcrypt from 'bcrypt'
import { PasswordProtection } from '../../domain/providers/PasswordProtection'


export class BcryptAdapter implements PasswordProtection{
    constructor() {

    }
   
    hash(value: string): Promise<string> {
        const hashed_value =  bcrypt.hash(value, 10)
    

        return hashed_value
    }

    compare(value: string, hashedValue: string): Promise<boolean> {
        const compared_value = bcrypt.compare(value, hashedValue)

        return compared_value
    }

       

}