import swaggerAutogen from 'swagger-autogen'

const doc = {
  info: {
    title: 'Leads Scoring Machine',
    description: 'API de Scoring de Leads com gerenciamento de instâncias WhatsApp'
  },
  host: 'localhost:3333',
  basePath: '/api',
  schemes: ['http'],
  consumes: ['application/json'],
  produces: ['application/json'],
  components: {
    schemas: {
      LoginRequest: {
        $email: 'user@example.com',
        $password: 'sua_senha'
      },
      LoginResponse: {
        token: 'eyJhbGciOiJIUzI1NiIs...'
      },
      RegisterRequest: {
        $name: 'Nome do Usuário',
        $cpf: '12345678901',
        $email: 'user@example.com',
        $password: 'Senha@123',
        $passwordConfirmation: 'Senha@123'
      },
      RegisterResponse: {
        message: 'register created'
      },
      CreateInstanceRequest: {
        $instanceName: 'minha-instancia'
      },
      InstanceResponse: {
        id: 'uuid-v4',
        instanceName: 'minha-instancia',
        status: 'active',
        qrcode: 'base64string',
        userId: 'uuid-v4',
        createdAt: '2024-01-01T00:00:00.000Z',
        updatedAt: '2024-01-01T00:00:00.000Z'
      },
      SendTextRequest: {
        $to: '5511999999999',
        $text: 'Olá, tudo bem?'
      },
      SendMediaRequest: {
        $to: '5511999999999',
        $url: 'https://exemplo.com/imagem.jpg',
        caption: 'Legenda opcional',
        mimeType: 'image/jpeg'
      },
      MessageResponse: {
        messageId: 'msg-id',
        status: 'sent',
        timestamp: '2024-01-01T00:00:00.000Z'
      },
      WebhookPayload: {
        event: 'messages.upsert',
        instance: 'instance-name',
        data: {}
      },
      ErrorResponse: {
        error: 'Mensagem de erro descritiva'
      },
      MissingParamError: {
        name: 'MissingParamError',
        message: 'Missing param: nomeDoCampo'
      }
    },
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT'
      }
    }
  }
}

const outputFile = './swagger-output.json'
const routes = ['./src/main/routes/*-routes.ts']

swaggerAutogen()(outputFile, routes, doc)