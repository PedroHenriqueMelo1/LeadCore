import { Request, Response, NextFunction } from 'express'

const windowMs = parseInt(process.env.RATE_LIMIT_WINDOW_MS || '60000', 10)
const maxRequests = parseInt(process.env.RATE_LIMIT_MAX || '100', 10)

interface RateLimitEntry {
    count: number
    resetTime: number
}

const store = new Map<string, RateLimitEntry>()

// Cleanup expired entries periodically
setInterval(() => {
    const now = Date.now()
    for (const [key, entry] of store) {
        if (now > entry.resetTime) {
            store.delete(key)
        }
    }
}, 60000)

export const rateLimiter = (req: Request, res: Response, next: NextFunction): void => {
    const userId = (req as any).userId

    // If no userId (unauthenticated routes like webhooks), rate limit by IP
    const key = userId || req.ip || 'unknown'

    const now = Date.now()
    const entry = store.get(key)

    if (!entry || now > entry.resetTime) {
        store.set(key, { count: 1, resetTime: now + windowMs })
        next()
        return
    }

    if (entry.count >= maxRequests) {
        res.status(429).json({
            error: 'Muitas requisições. Tente novamente mais tarde.',
            retryAfterMs: entry.resetTime - now
        })
        return
    }

    entry.count++
    next()
}