import { exec } from 'node:child_process'
import pool from '../config/database'

const EVOLUTION_URL = process.env.EVOLUTION_API_URL || 'http://localhost:8080'

interface CheckResult {
  name: string
  ok: boolean
  error?: string
}

interface PreFlightResult{
    isReady: boolean
    dependencies: CheckResult[]
}

const CHECK_TIMEOUT = 5000

async function withTimeout<T>(promise: Promise<T>, name: string): Promise<T> {
  const timer = new Promise<never>((_, reject) =>
    setTimeout(() => reject(new Error(`Timeout after ${CHECK_TIMEOUT}ms`)), CHECK_TIMEOUT)
  )
  return Promise.race([promise, timer])
}

async function checkPostgres(): Promise<CheckResult> {
  try {
    await withTimeout(
      (async () => {
        const client = await pool.connect()
        try {
          await client.query('SELECT 1')
        } finally {
          client.release()
        }
      })(),
      'PostgreSQL'
    )
    return { name: 'PostgreSQL', ok: true }
  } catch (error) {
    return { name: 'PostgreSQL', ok: false, error: (error as Error).message }
  }
}

async function checkEvolution(): Promise<CheckResult> {
  try {
    const response = await fetch(EVOLUTION_URL, { signal: AbortSignal.timeout(CHECK_TIMEOUT) })
    return { name: 'Evolution API', ok: response.ok }
  } catch (error) {
    return { name: 'Evolution API', ok: false, error: (error as Error).message }
  }
}

 async function preflight(): Promise<CheckResult[]> {
  const [pg, evo] = await Promise.all([checkPostgres(), checkEvolution()])

  for (const result of [pg, evo]) {
    if (result.ok) {
      console.log(`[PREFLIGHT] ${result.name}: OK`)
    } else {
      console.error(`[PREFLIGHT] ${result.name}: FAILED — ${result.error}`)
    }
  }

  return [pg, evo]
}


export default async function Main(): Promise<boolean | Error>   {
   

    const execPreflight = await  preflight()

    
    execPreflight.map((dependencie) => {
        if(!dependencie.ok)  throw new Error(`PREFLIGHT TEST REJECTED: ONE OR MORE DEPENDENCIES IS UNAVAILABLE.`)
     })
    
    
     return true
}

