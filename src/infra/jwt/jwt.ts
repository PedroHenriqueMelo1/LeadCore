import { CredentialSignerPort } from '../../domain/ports/CredentialAcessSigner';
import  jwt  from 'jsonwebtoken';
import 'dotenv/config'

const JWT_SECRET_KEY = process.env.JWT_SECRET as string

export class AcessSignerCredentials implements CredentialSignerPort {
    sign(userId: string): string {
        return jwt.sign({ userId }, JWT_SECRET_KEY, { expiresIn: '1h' })
    }

    verify(token: string): { userId: string } {
        const decoded = jwt.verify(token, JWT_SECRET_KEY) as { userId: string }
        return { userId: decoded.userId }
    }
}