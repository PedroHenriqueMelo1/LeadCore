import { IEvolutionClient } from '../../domain/ports/EvolutionClient'
import { EvolutionApiError } from './errors/EvolutionApiError'

export class EvolutionClient implements IEvolutionClient {
    constructor(
        private readonly baseUrl: string,
        private readonly apiKey: string
    ) {}

    private async request<T>(path: string, options: RequestInit = {}): Promise<T> {
        const url = `${this.baseUrl}${path}`
        const headers: Record<string, string> = {
            'Content-Type': 'application/json',
            'apikey': this.apiKey,
            ...(options.headers as Record<string, string> || {})
        }

        const response = await fetch(url, {
            ...options,
            headers
        })

        if (!response.ok) {
            const errorBody = await response.text()
            throw new EvolutionApiError(
                `Evolution API error ${response.status}: ${errorBody}`,
                response.status
            )
        }

        const contentType = response.headers.get('content-type')
        if (contentType && contentType.includes('application/json')) {
            return response.json() as Promise<T>
        }

        return {} as T
    }

    async createInstance(instanceName: string): Promise<{ instanceName: string; status: string }> {
        return this.request('/instance/create', {
            method: 'POST',
            body: JSON.stringify({ instanceName })
        })
    }

    async getInstance(instanceName: string): Promise<{ instanceName: string; status: string; connectionStatus: string }> {
        return this.request(`/instance/connectionState/${instanceName}`)
    }

    async deleteInstance(instanceName: string): Promise<void> {
        return this.request(`/instance/delete/${instanceName}`, { method: 'DELETE' })
    }

    async connectInstance(instanceName: string): Promise<{ qrCode: string }> {
        return this.request(`/instance/connect/${instanceName}`, { method: 'POST' })
    }

    async disconnectInstance(instanceName: string): Promise<void> {
        return this.request(`/instance/logout/${instanceName}`, { method: 'POST' })
    }

    async restartInstance(instanceName: string): Promise<void> {
        return this.request(`/instance/restart/${instanceName}`, { method: 'POST' })
    }

    async sendText(instanceName: string, to: string, text: string): Promise<{ messageId: string }> {
        return this.request(`/message/sendText/${instanceName}`, {
            method: 'POST',
            body: JSON.stringify({ number: to, text })
        })
    }

    async sendMedia(instanceName: string, to: string, media: { url: string; caption?: string; mimeType?: string }): Promise<{ messageId: string }> {
        return this.request(`/message/sendMedia/${instanceName}`, {
            method: 'POST',
            body: JSON.stringify({
                number: to,
                mediatype: media.mimeType || 'image',
                media: media.url,
                caption: media.caption || ''
            })
        })
    }
}