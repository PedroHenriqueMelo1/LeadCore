import express from 'express'
import setupMiddlewares from './middlewares'
import setupRoutes from './routes'

const app = express()
setupMiddlewares(app) // registro de middlewares
setupRoutes(app) // registro de rotas
export default app