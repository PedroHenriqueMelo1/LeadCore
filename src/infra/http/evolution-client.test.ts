import { EvolutionClient } from './evolution-client'
import { EvolutionApiError } from './errors/EvolutionApiError'

const makeFetchMock = (responseData: any, ok = true, status = 200, contentType = 'application/json') => {
    return jest.fn().mockResolvedValue({
        ok,
        status,
        headers: { get: () => contentType },
        json: () => Promise.resolve(responseData),
        text: () => Promise.resolve(JSON.stringify(responseData))
    })
}

describe('EvolutionClient', () => {
    const baseUrl = 'http://localhost:8080'
    const apiKey = 'test-key'
    let originalFetch: any

    beforeEach(() => {
        originalFetch = global.fetch
    })

    afterEach(() => {
        global.fetch = originalFetch
    })

    describe('createInstance', () => {
        test('should call Evolution API and return instance data', async () => {
            const mockResponse = { instanceName: 'test-inst', status: 'created' }
            global.fetch = makeFetchMock(mockResponse) as any

            const sut = new EvolutionClient(baseUrl, apiKey)
            const result = await sut.createInstance('test-inst')

            expect(global.fetch).toHaveBeenCalledWith(
                'http://localhost:8080/instance/create',
                expect.objectContaining({
                    method: 'POST',
                    headers: expect.objectContaining({ apikey: apiKey })
                })
            )
            expect(result).toEqual(mockResponse)
        })

        test('should throw EvolutionApiError on non-2xx response', async () => {
            global.fetch = makeFetchMock({ error: 'Bad request' }, false, 400) as any

            const sut = new EvolutionClient(baseUrl, apiKey)

            await expect(sut.createInstance('test-inst')).rejects.toThrow(EvolutionApiError)
        })
    })

    describe('getInstance', () => {
        test('should return instance connection state', async () => {
            const mockResponse = { instanceName: 'test-inst', status: 'open', connectionStatus: 'open' }
            global.fetch = makeFetchMock(mockResponse) as any

            const sut = new EvolutionClient(baseUrl, apiKey)
            const result = await sut.getInstance('test-inst')

            expect(global.fetch).toHaveBeenCalledWith(
                'http://localhost:8080/instance/connectionState/test-inst',
                expect.objectContaining({ headers: expect.objectContaining({ apikey: apiKey }) })
            )
            expect(result).toEqual(mockResponse)
        })
    })

    describe('deleteInstance', () => {
        test('should call delete endpoint', async () => {
            global.fetch = makeFetchMock({}) as any

            const sut = new EvolutionClient(baseUrl, apiKey)
            await sut.deleteInstance('test-inst')

            expect(global.fetch).toHaveBeenCalledWith(
                'http://localhost:8080/instance/delete/test-inst',
                expect.objectContaining({ method: 'DELETE' })
            )
        })
    })

    describe('connectInstance', () => {
        test('should return QR code', async () => {
            const mockResponse = { qrCode: 'base64-qr-code' }
            global.fetch = makeFetchMock(mockResponse) as any

            const sut = new EvolutionClient(baseUrl, apiKey)
            const result = await sut.connectInstance('test-inst')

            expect(result).toEqual(mockResponse)
            expect(global.fetch).toHaveBeenCalledWith(
                'http://localhost:8080/instance/connect/test-inst',
                expect.objectContaining({ method: 'POST' })
            )
        })
    })

    describe('disconnectInstance', () => {
        test('should call logout endpoint', async () => {
            global.fetch = makeFetchMock({}) as any

            const sut = new EvolutionClient(baseUrl, apiKey)
            await sut.disconnectInstance('test-inst')

            expect(global.fetch).toHaveBeenCalledWith(
                'http://localhost:8080/instance/logout/test-inst',
                expect.objectContaining({ method: 'POST' })
            )
        })
    })

    describe('restartInstance', () => {
        test('should call restart endpoint', async () => {
            global.fetch = makeFetchMock({}) as any

            const sut = new EvolutionClient(baseUrl, apiKey)
            await sut.restartInstance('test-inst')

            expect(global.fetch).toHaveBeenCalledWith(
                'http://localhost:8080/instance/restart/test-inst',
                expect.objectContaining({ method: 'POST' })
            )
        })
    })

    describe('sendText', () => {
        test('should send text message via Evolution', async () => {
            const mockResponse = { messageId: 'msg-123' }
            global.fetch = makeFetchMock(mockResponse) as any

            const sut = new EvolutionClient(baseUrl, apiKey)
            const result = await sut.sendText('test-inst', '5521999999999', 'Hello!')

            expect(global.fetch).toHaveBeenCalledWith(
                'http://localhost:8080/message/sendText/test-inst',
                expect.objectContaining({
                    method: 'POST',
                    body: JSON.stringify({ number: '5521999999999', text: 'Hello!' })
                })
            )
            expect(result).toEqual(mockResponse)
        })
    })

    describe('sendMedia', () => {
        test('should send media via Evolution', async () => {
            const mockResponse = { messageId: 'msg-456' }
            global.fetch = makeFetchMock(mockResponse) as any

            const sut = new EvolutionClient(baseUrl, apiKey)
            const result = await sut.sendMedia('test-inst', '5521999999999', {
                url: 'https://example.com/img.jpg',
                caption: 'Check this'
            })

            expect(global.fetch).toHaveBeenCalledWith(
                'http://localhost:8080/message/sendMedia/test-inst',
                expect.objectContaining({
                    method: 'POST',
                    body: JSON.stringify({
                        number: '5521999999999',
                        mediatype: 'image',
                        media: 'https://example.com/img.jpg',
                        caption: 'Check this'
                    })
                })
            )
            expect(result).toEqual(mockResponse)
        })
    })
})