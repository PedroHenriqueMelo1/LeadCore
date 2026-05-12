import { Router } from 'express'
import { adaptRoute } from '../adapters/express-route-adapter'
import { authRequired } from '../middlewares/auth-required'
import { rateLimiter } from '../middlewares/rate-limiter'
import { makeCreateInstanceController } from '../factories/makeCreateInstanceController'
import { makeListInstancesController } from '../factories/makeListInstancesController'
import { makeGetInstanceController } from '../factories/makeGetInstanceController'
import { makeDeleteInstanceController } from '../factories/makeDeleteInstanceController'
import { makeConnectInstanceController } from '../factories/makeConnectInstanceController'
import { makeDisconnectInstanceController } from '../factories/makeDisconnectInstanceController'
import { makeRestartInstanceController } from '../factories/makeRestartInstanceController'

export default (router: Router): void => {
    router.post('/instances',
        authRequired,
        rateLimiter,
        adaptRoute(makeCreateInstanceController())
    )
    router.get('/instances',
        authRequired,
        rateLimiter,
        adaptRoute(makeListInstancesController())
    )
    router.get('/instances/:id',
        authRequired,
        rateLimiter,
        adaptRoute(makeGetInstanceController())
    )
    router.delete('/instances/:id',
        authRequired,
        rateLimiter,
        adaptRoute(makeDeleteInstanceController())
    )
    router.post('/instances/:id/connect',
        authRequired,
        rateLimiter,
        adaptRoute(makeConnectInstanceController())
    )
    router.post('/instances/:id/disconnect',
        authRequired,
        rateLimiter,
        adaptRoute(makeDisconnectInstanceController())
    )
    router.post('/instances/:id/restart',
        authRequired,
        rateLimiter,
        adaptRoute(makeRestartInstanceController())
    )
}