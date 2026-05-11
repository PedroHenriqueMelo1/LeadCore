export interface IEvolutionClient {
    createInstance(instanceName: string): Promise<{ instanceName: string; status: string }>
    getInstance(instanceName: string): Promise<{ instanceName: string; status: string; connectionStatus: string }>
    deleteInstance(instanceName: string): Promise<void>
    connectInstance(instanceName: string): Promise<{ qrCode: string }>
    disconnectInstance(instanceName: string): Promise<void>
    restartInstance(instanceName: string): Promise<void>
    sendText(instanceName: string, to: string, text: string): Promise<{ messageId: string }>
    sendMedia(instanceName: string, to: string, media: { url: string; caption?: string; mimeType?: string }): Promise<{ messageId: string }>
}