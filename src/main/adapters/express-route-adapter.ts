import { Controller } from '../../controllers/protocols/Controller';
import {Request, Response} from 'express'

export const adaptRoute = (controller: Controller) => {
    return async (req: Request, res: Response) => {
        const httpRequest = {
            body: req.body,
            params: req.params,
            headers: req.headers
        }

        try {
            const httpResponse = await controller.handle(httpRequest)
            res.status(httpResponse.statusCode).json(httpResponse.body)
        } catch (error) {
            console.error('[adaptRoute] Error:', {
                message: error instanceof Error ? error.message : String(error),
                stack: error instanceof Error ? error.stack : undefined,
                path: req.path,
                method: req.method,
                body: req.body
            })
            res.status(500).json({ error: 'Internal server error' })
        }
    }
}