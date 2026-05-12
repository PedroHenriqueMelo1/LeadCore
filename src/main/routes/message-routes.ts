import { Router } from 'express'
import { adaptRoute } from '../adapters/express-route-adapter'
import { authRequired } from '../middlewares/auth-required'
import { rateLimiter } from '../middlewares/rate-limiter'
import { makeSendTextController } from '../factories/makeSendTextController'
import { makeSendMediaController } from '../factories/makeSendMediaController'

export default (router: Router): void => {
    router.post('/instances/:id/messages/text',
        authRequired,
        rateLimiter,
        adaptRoute(makeSendTextController())
    )
    router.post('/instances/:id/messages/media',
        authRequired,
        rateLimiter,
        adaptRoute(makeSendMediaController())
    )
}