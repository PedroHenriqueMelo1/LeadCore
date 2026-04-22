export interface Controller {
    handle: (request: any) => Promise<{ statusCode: number; body: any }>
}