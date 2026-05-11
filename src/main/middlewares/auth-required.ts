import { Request, Response, NextFunction } from 'express'
import { AcessSignerCredentials } from '../../infra/jwt/jwt'

const jwtVerifier = new AcessSignerCredentials()

export const authRequired = (req: Request, res: Response, next: NextFunction): void => {
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        res.status(401).json({ error: 'Token de autenticação não fornecido' })
        return
    }

    const token = authHeader.split(' ')[1]

    try {
        const decoded = jwtVerifier.verify(token)
        ;(req as any).userId = decoded.userId
        next()
    } catch {
        res.status(401).json({ error: 'Token inválido ou expirado' })
    }
}