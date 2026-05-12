import { EvolutionClient } from '../../infra/http/evolution-client'

const EVOLUTION_API_URL = process.env.EVOLUTION_API_URL || 'http://localhost:8080'
const EVOLUTION_API_KEY = process.env.EVOLUTION_API_KEY || ''

export const makeEvolutionClient = (): EvolutionClient => {
    return new EvolutionClient(EVOLUTION_API_URL, EVOLUTION_API_KEY)
}