import { authRequired } from './auth-required'
import { Request, Response } from 'express'

describe('authRequired middleware', () => {
    test('should return 401 when no authorization header', () => {
        const req = { headers: {} } as Request
        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn()
        } as any as Response
        const next = jest.fn()

        authRequired(req, res, next)

        expect(res.status).toHaveBeenCalledWith(401)
        expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ error: expect.any(String) }))
        expect(next).not.toHaveBeenCalled()
    })

    test('should return 401 when token is not Bearer', () => {
        const req = { headers: { authorization: 'Basic asdf' } } as any as Request
        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn()
        } as any as Response
        const next = jest.fn()

        authRequired(req, res, next)

        expect(res.status).toHaveBeenCalledWith(401)
        expect(next).not.toHaveBeenCalled()
    })

    test('should return 401 for malformed JWT', () => {
        const req = { headers: { authorization: 'Bearer invalid.jwt.token' } } as any as Request
        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn()
        } as any as Response
        const next = jest.fn()

        authRequired(req, res, next)

        expect(res.status).toHaveBeenCalledWith(401)
        expect(next).not.toHaveBeenCalled()
    })

    test('should set userId and call next for a valid token', () => {
        // Use a real JWT signed by our verifier for a known userId
        const { AcessSignerCredentials } = require('../../infra/jwt/jwt')
        const signer = new AcessSignerCredentials()
        const token = signer.sign('42')

        const req = { headers: { authorization: `Bearer ${token}` } } as any as Request
        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn()
        } as any as Response
        const next = jest.fn()

        authRequired(req, res, next)

        expect(next).toHaveBeenCalled()
        expect((req as any).userId).toBe('42')
    })
})