# ChatP Back-End — Documentação da Arquitetura

> Última atualização: 2026-05-13 | 91 testes, 0 falhas | TypeScript compila limpo

---

## 1. Visão Geral

O back-end do ChatP é uma API Node.js com Express e TypeScript que implementa **Clean Architecture / Hexagonal Architecture**. O projeto segue o princípio de **dependência unidirecional**: camadas externas dependem das internas, nunca o contrário.

A stack atual:

| Camada | Tecnologia |
|---|---|
| Runtime | Node.js 18+ |
| Framework HTTP | Express |
| Linguagem | TypeScript |
| Banco de dados | PostgreSQL (via `pg` pool) |
| Auth / Tokens | JWT (`jsonwebtoken`) |
| Hash de senhas | bcrypt |
| Logger | Pino |
| WhatsApp Gateway | Evolution API (Docker, porta 8080) |
| Testes | Jest |
| Lint | ESLint |

---

## 2. Estrutura de Diretórios

```
src/
├── config/                    # Configuração do pool PostgreSQL
│   └── database.ts
│
├── controllers/               # Camada HTTP — valida request e chama service
│   ├── protocols/
│   │   └── Controller.ts      # Interface: handle(request) => { statusCode, body }
│   ├── errors/
│   │   └── MissingFieldError.ts
│   ├── login/
│   │   └── login.ts
│   ├── register/
│   │   └── register.ts
│   ├── instances/             # CRUD + operações de instância WhatsApp
│   │   ├── create.ts
│   │   ├── list.ts
│   │   ├── get.ts
│   │   ├── delete.ts
│   │   ├── connect.ts
│   │   ├── disconnect.ts
│   │   └── restart.ts
│   ├── messages/              # Envio de mensagens
│   │   ├── sendText.ts
│   │   └── sendMedia.ts
│   └── webhooks/
│       └── evolution.ts       # Recebe eventos da Evolution API
│
├── domain/                    # CORAÇÃO DO SISTEMA — regras de negócio puras
│   ├── User/
│   │   ├── user.ts            # UserEntity com factory method
│   │   ├── email.ts           # EmailVO + InvalidEmailError
│   │   ├── name.ts            # NameVO + InvalidNameError
│   │   └── protocol.ts        # UserInput type
│   ├── ports/                 # Interfaces / contratos (inversão de dependência)
│   │   ├── CredentialAcessSigner.ts   # sign() + verify()
│   │   ├── EvolutionClient.ts         # Contrato do client Evolution API
│   │   ├── InstanceRepository.ts      # Contrato do repositório de instâncias
│   │   └── PasswordProtection.ts      # hash() + compare()
│   └── providers/             # (contém PasswordProtection re-export)
│       └── PasswordProtection.ts
│
├── infra/                     # Implementações concretas de tecnologia
│   ├── bcrypt/
│   │   └── bcrypt.ts          # Adapter: PasswordProtection com bcrypt
│   ├── jwt/
│   │   └── jwt.ts             # Adapter: CredentialSignerPort com jsonwebtoken
│   ├── http/
│   │   ├── evolution-client.ts       # HTTP client da Evolution API (fetch nativo)
│   │   └── errors/
│   │       └── EvolutionApiError.ts
│   └── logger/
│       └── index.ts           # Pino logger
│
├── main/                      # Bootstrap da aplicação (Composition Root)
│   ├── server.ts              # Entry point
│   ├── adapters/
│   │   └── express-route-adapter.ts  # Ponte Express → Controller protocol
│   ├── config/
│   │   ├── app.ts             # Cria o Express app
│   │   ├── middlewares.ts     # Registra middlewares globais
│   │   └── routes.ts          # Auto-discovery de rotas com fast-glob
│   ├── middlewares/
│   │   ├── index.ts           # Barrel exports
│   │   ├── auth-required.ts   # JWT verification middleware
│   │   ├── rate-limiter.ts    # Rate limiting in-memory
│   │   ├── body-parser.ts     # JSON body parser
│   │   ├── cors.ts            # CORS headers
│   │   └── content-type.ts    # Content-Type: application/json
│   ├── routes/
│   │   ├── login-routes.ts
│   │   ├── register-routes.ts
│   │   ├── instance-routes.ts
│   │   ├── message-routes.ts
│   │   └── webhook-routes.ts
│   └── factories/
│       ├── makeLoginController.ts
│       ├── makeRegisterController.ts
│       ├── makeEvolutionClient.ts
│       ├── makeInstanceRepository.ts
│       ├── makeCreateInstanceController.ts
│       ├── makeListInstancesController.ts
│       ├── makeGetInstanceController.ts
│       ├── makeDeleteInstanceController.ts
│       ├── makeConnectInstanceController.ts
│       ├── makeDisconnectInstanceController.ts
│       ├── makeRestartInstanceController.ts
│       ├── makeSendTextController.ts
│       ├── makeSendMediaController.ts
│       └── makeEvolutionWebhookController.ts
│
├── repository/                # Acesso a dados (implementa portas do domain)
│   ├── users/
│   │   ├── Repository.ts      # PostgreSQL via pg pool
│   │   ├── in-memory.ts       # Falso repositório para testes
│   │   ├── protocols/
│   │   │   ├── contract.ts    # IUserRepository
│   │   │   └── query-data.ts
│   │   └── errors/
│   │       ├── RepositoryError.ts
│   │       └── duplicateRegister.ts
│   └── instances/
│       ├── Repository.ts      # PostgreSQL via pg pool
│       └── in-memory.ts       # Falso repositório para testes
│
├── services/                  # Casos de uso — orquestram domínio + infra
│   ├── errors/                # Erros de negócio
│   │   ├── InstanceLimitReached.ts
│   │   ├── InstanceNotFound.ts
│   │   ├── InstanceNotOwned.ts
│   │   ├── PasswordDontMatch.ts
│   │   ├── QueryNotFound.ts
│   │   └── UserAlreadyExists.ts
│   ├── users/
│   │   ├── authenticate/
│   │   │   └── service.ts     # Login: busca usuário, compara hash, gera JWT
│   │   ├── register/
│   │   │   └── service.ts     # Registro: valida entidade, verifica duplicata, persiste
│   │   └── protocols/
│   ├── instances/
│   │   ├── create/service.ts
│   │   ├── list/service.ts
│   │   ├── get/service.ts
│   │   ├── delete/service.ts
│   │   ├── connect/service.ts
│   │   ├── disconnect/service.ts
│   │   └── restart/service.ts
│   ├── messages/
│   │   ├── sendText/service.ts
│   │   └── sendMedia/service.ts
│   └── webhooks/
│       └── process/service.ts
│
└── migrations/
    ├── createUsers.ts
    └── createInstances.ts
```

---

## 3. Arquitetura em Camadas — O Fluxo de uma Requisição

```
┌────────────────────────────────────────────────────────────────┐
│                        HTTP REQUEST                            │
│                   POST /api/instances                          │
│       Headers: Authorization: Bearer <JWT>                     │
│       Body: { "instanceName": "meu-bot" }                      │
└────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────┐
│  1. MIDDLEWARES GLOBAIS (src/main/config/middlewares.ts)          │
│     ├── BodyParser     → req.body em JSON                        │
│     ├── Cors           → headers CORS                            │
│     └── ContentType    → Content-Type: application/json           │
└──────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────┐
│  2. ROUTE MIDDLEWARES (src/main/routes/instance-routes.ts)        │
│     ├── authRequired   → extrai JWT, decodifica, injeta userId   │
│     └── rateLimiter    → conta requisições por userId             │
└──────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────┐
│  3. ADAPTROUTE (src/main/adapters/express-route-adapter.ts)       │
│     Converte Express (req, res) → Controller Protocol             │
│     httpRequest = { body, params, headers }                       │
│     Chama controller.handle(httpRequest)                          │
│     Converte { statusCode, body } → res.status().json()           │
└──────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────┐
│  4. CONTROLLER (src/controllers/instances/create.ts)              │
│     - Valida se body e instanceName existem                       │
│     - Extrai userId de headers.userid                             │
│     - Chama service.execute(userId, instanceName)                 │
│     - Mapeia resultado com instanceof → HTTP status code          │
│       • InstanceLimitReached → 400                                │
│       • Error genérico       → 500                                │
│       • Sucesso              → 201                                │
└──────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────┐
│  5. SERVICE (src/services/instances/create/service.ts)            │
│     - findByNameAndUser(userId, instanceName) → duplicata?        │
│     - countByUser(userId) < LIMIT → limite excedido?              │
│     - evolutionClient.createInstance(instanceName) → Evolution    │
│     - repository.create(userId, instanceName, data) → PostgreSQL  │
│     - Retorna instância OU Error (nunca throw)                    │
└──────────────────────────────────────────────────────────────────┘
                              │
                    ┌─────────┴──────────┐
                    ▼                    ▼
┌──────────────────────────┐  ┌──────────────────────────┐
│  EvolutionClient         │  │  InstanceRepository      │
│  (src/infra/http/)       │  │  (src/repository/)       │
│                          │  │                          │
│  POST /instance/create   │  │  INSERT INTO instances   │
│  → Evolution API :8080   │  │  → PostgreSQL            │
└──────────────────────────┘  └──────────────────────────┘
```

---

## 4. O Ciclo de Vida dos Dados

```
                    HTTP BODY (JSON cru)
                         │
                         ▼
              ┌─────────────────────┐
              │     UserInput       │  ← interface (domain/User/protocol.ts)
              │  { name, cpf,       │
              │    email, password, │
              │    passwordConf }   │
              └─────────────────────┘
                         │
                         ▼
              ┌─────────────────────┐
              │   UserEntity.create │  ← factory method
              │   ┌───────────────┐ │
              │   │ NameVO.create │ │  ← value object (não vazio)
              │   │ EmailVO.create│ │  ← value object (regex + lowercase)
              │   └───────────────┘ │
              │   Retorna Entity ou │
              │   InvalidNameError  │
              │   InvalidEmailError │
              └─────────────────────┘
                         │
                         ▼
              ┌─────────────────────┐
              │    RegisterUser     │  ← service orquestra
              │      Service        │
              │  .execute(data)     │
              │                     │
              │  1. UserEntity      │
              │  2. findRegister    │
              │  3. hash password   │
              │  4. repository.save │
              └─────────────────────┘
                         │
                         ▼
              ┌─────────────────────┐
              │   UserRepository    │  ← PostgreSQL
              │   INSERT INTO users │
              └─────────────────────┘
```

---

## 5. Padrões de Código

### 5.1 Error-as-Values

Erros de negócio NUNCA são lançados. São retornados como objetos.

```typescript
// ❌ ERRADO — nunca fazer isso
async execute(userId: string) {
  if (count >= limit) throw new InstanceLimitReached(limit)
  // ...
}

// ✅ CORRETO — retornar o erro
async execute(userId: string) {
  if (count >= limit) return new InstanceLimitReached(limit)
  // ...
}
```

**Tratamento no controller com `instanceof`:**

```typescript
// src/controllers/instances/create.ts
const result = await this.service.execute(userId, instanceName)

if (result instanceof InstanceLimitReached) {
    return { statusCode: 400, body: result }
}
if (result instanceof Error) {
    return { statusCode: 500, body: result }
}
return { statusCode: 201, body: result }
```

### 5.2 Controller Interface (Protocolo Universal)

```typescript
// src/controllers/protocols/Controller.ts
export interface Controller {
    handle(request: any): Promise<{ statusCode: number, body: any }>
}
```

Todo controller implementa essa interface. O `adaptRoute` faz a ponte com Express.

### 5.3 Dependency Injection Manual (Factory Functions)

Nada de container DI. Cada factory constrói a árvore de dependências manualmente:

```typescript
// src/main/factories/makeCreateInstanceController.ts
export const makeCreateInstanceController = (): Controller => {
    const instanceRepository = makeInstanceRepository()     // PostgreSQL
    const evolutionClient = makeEvolutionClient()           // HTTP client
    const service = new CreateInstanceService(
        instanceRepository,
        evolutionClient
    )
    return new CreateInstanceController(service)
}
```

### 5.4 Auto-Discovery de Rotas

Rotas são carregadas automaticamente com `fast-glob`:

```typescript
// src/main/config/routes.ts
fg.sync('**/src/main/routes/**routes.ts').map(async file =>
    (await import(`../../../${file}`)).default(router)
)
```

Arquivo de rota exporta uma função `default(router: Router): void`.

### 5.5 In-Memory Repository para Testes

Cada repository tem uma versão em memória que implementa a mesma interface:

```
repository/users/Repository.ts       → PostgreSQL real
repository/users/in-memory.ts        → Array em memória (testes)
repository/instances/Repository.ts   → PostgreSQL real
repository/instances/in-memory.ts    → Array em memória (testes)
```

Isso permite testar services sem banco de dados.

---

## 6. API Endpoints

### 6.1 Autenticação

| Método | Rota | Auth | Descrição |
|---|---|---|---|
| `POST` | `/api/register` | Não | Registro de usuário |
| `POST` | `/api/login` | Não | Login (retorna JWT) |

**Fluxo de login:**
```
POST /api/login { email, password }
  → AuthenticateUserService
    → repository.findRegisterbylogin({ email })
    → QueryNotFound? → controller retorna 404
    → passwordProtection.compare(password, hashedPassword)
    → PasswordDontMatch? → controller retorna 401
    → credentialSigner.sign(userId) → JWT
    → controller retorna 200 { token }
```

### 6.2 Instâncias WhatsApp

| Método | Rota | Auth | Rate Limit | Descrição |
|---|---|---|---|---|
| `POST` | `/api/instances` | Sim | Sim | Criar instância |
| `GET` | `/api/instances` | Sim | Sim | Listar instâncias do usuário |
| `GET` | `/api/instances/:id` | Sim | Sim | Detalhar instância |
| `DELETE` | `/api/instances/:id` | Sim | Sim | Deletar instância |
| `POST` | `/api/instances/:id/connect` | Sim | Sim | Conectar (QR code) |
| `POST` | `/api/instances/:id/disconnect` | Sim | Sim | Desconectar |
| `POST` | `/api/instances/:id/restart` | Sim | Sim | Reiniciar |

**Regras de negócio na criação de instância:**
1. `findByNameAndUser(userId, instanceName)` — nome duplicado → `InstanceLimitReached`
2. `countByUser(userId) >= LIMIT` → `InstanceLimitReached`
3. `evolutionClient.createInstance(instanceName)` — cria na Evolution API
4. `repository.create(userId, instanceName, evolutionData)` — persiste local

**Validação de ownership** (presente em GET, DELETE, CONNECT, DISCONNECT, RESTART):
1. `findById(instanceId)` → `null`? → `InstanceNotFound`
2. `instance.userId !== userId`? → `InstanceNotOwned`

**Resiliência no DELETE:**
- Mesmo se Evolution API falhar, o registro local é removido (`try/catch` no Evolution, mas `repository.delete` sempre executa)

### 6.3 Mensagens

| Método | Rota | Auth | Rate Limit | Descrição |
|---|---|---|---|---|
| `POST` | `/api/instances/:id/messages/text` | Sim | Sim | Enviar texto |
| `POST` | `/api/instances/:id/messages/media` | Sim | Sim | Enviar mídia |

### 6.4 Webhooks

| Método | Rota | Auth | Rate Limit | Descrição |
|---|---|---|---|---|
| `POST` | `/api/webhooks/evolution` | Não | Não | Eventos da Evolution API |

A rota de webhook não tem auth porque a Evolution API chama esse endpoint diretamente.

---

## 7. Diagrama de Integração — Evolution API Gateway

```
┌──────────────────────────────────────────────────────────────────┐
│                        CLIENTE (Front-end)                        │
│                   JWT no header Authorization                     │
└──────────────────────────────────────────────────────────────────┘
                                 │
                                 ▼
┌──────────────────────────────────────────────────────────────────┐
│                     EXPRESS APP (ChatP Back-end)                  │
│                                                                  │
│  ┌────────────┐   ┌─────────────┐   ┌───────────────────────┐   │
│  │ Middlewares │──▶│ authRequired│──▶│ Instância Controller  │   │
│  │  globais    │   │ rateLimiter │   │ Mensagem Controller   │   │
│  └────────────┘   └─────────────┘   │ Webhook Controller    │   │
│                                      └───────────┬───────────┘   │
│                                                  │               │
│                    ┌─────────────────────────────┼───────┐       │
│                    │          SERVICES            │       │       │
│                    │                              │       │       │
│                    │  CreateInstanceService       │       │       │
│                    │  DeleteInstanceService       │       │       │
│                    │  SendTextService             │       │       │
│                    │  ...                         │       │       │
│                    └──────────┬───────────────────┘       │       │
│                               │                           │       │
│          ┌────────────────────┼────────────────────┐      │       │
│          │                    │                    │      │       │
│          ▼                    ▼                    ▼      │       │
│  ┌──────────────┐  ┌──────────────────┐  ┌────────────┐  │       │
│  │ PostgreSQL   │  │ EvolutionClient  │  │ Webhook    │  │       │
│  │ (instâncias, │  │ (HTTP :8080)     │  │ Controller │  │       │
│  │  usuários)   │  │                  │  │ (recebe    │  │       │
│  └──────────────┘  └────────┬─────────┘  │  eventos)  │  │       │
│                             │            └────────────┘  │       │
└─────────────────────────────┼──────────────────────────────┘     │
                              │                                    │
                              ▼                                    │
┌──────────────────────────────────────────────────────────────────┐
│                   EVOLUTION API (Docker :8080)                    │
│                                                                  │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐                 │
│  │ Instances  │  │ Messages   │  │ Webhooks   │                 │
│  │ CRUD       │  │ sendText   │  │ (envia     │                 │
│  │ connect    │  │ sendMedia  │  │  eventos   │                 │
│  │ disconnect │  │            │  │  para nós) │                 │
│  └────────────┘  └────────────┘  └─────┬──────┘                 │
│                                        │                         │
│                            POST /api/webhooks/evolution          │
│                                        │                         │
└────────────────────────────────────────┼─────────────────────────┘
                                         │
                                         ▼
                              ChatP Webhook Controller
```

---

## 8. Banco de Dados — Schema

### Tabela: `users`

```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,         -- userId usado no JWT
    name VARCHAR(255) NOT NULL,
    cpf VARCHAR(14) UNIQUE,
    email VARCHAR(255) UNIQUE,     -- usado como login (findRegisterbylogin)
    hashedPassword TEXT NOT NULL,   -- bcrypt hash
    created_at TIMESTAMP DEFAULT NOW()
);
```

### Tabela: `instances`

```sql
CREATE TABLE instances (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id),
    instance_name VARCHAR(255) NOT NULL,
    phone_number VARCHAR(20),
    status VARCHAR(20) DEFAULT 'pending',
    evolution_data JSONB DEFAULT '{}',
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    UNIQUE(user_id, instance_name)   -- um usuário não pode ter 2 instâncias com mesmo nome
);
```

---

### Tabela: `leads`

```sql
CREATE TABLE leads (
    id SERIAL PRIMARY KEY,
    remote_jid VARCHAR(255) NOT NULL UNIQUE,   -- identificador do contato no WhatsApp (ex: 5511999999999@s.whatsapp.net)
    instance_name VARCHAR(255) NOT NULL,        -- nome da instância que originou o evento
    status VARCHAR(30) NOT NULL DEFAULT 'em_atendimento',  -- em_atendimento | humano | finalizado
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);
```

---
## 9. Configuração — Variáveis de Ambiente (.env)

```bash
# PostgreSQL
DATABASE_URL=postgresql://user:password@localhost:5432/chatp
DB_HOST=localhost
DB_PORT=5432
DB_USER=chatp_user
DB_PASSWORD=chatp_pass
DB_NAME=chatp_db

# Evolution API
EVOLUTION_API_URL=http://localhost:8080
EVOLUTION_API_KEY=your-evolution-api-key

# JWT
JWT_SECRET_KEY=your-secret-key

# Negócio
INSTANCE_LIMIT_PER_USER=3          # máximo de instâncias por usuário

# Rate Limiting
RATE_LIMIT_MAX=100                 # requisições por janela
RATE_LIMIT_WINDOW_MS=60000         # janela em ms (padrão 1 minuto)
```

---

## 10. Testes

### Estrutura de testes por componente

| Componente | Arquivo de teste | Testes | Testa o quê |
|---|---|---|---|
| **Domain** | `domain/User/user.test.ts` | — | Criação de UserEntity e Value Objects |
| **Infra** | `infra/http/evolution-client.test.ts` | 9 | HTTP client com mock de fetch |
| **Middlewares** | `main/middlewares/auth-required.test.ts` | 4 | JWT válido/inválido/ausente |
| | `main/middlewares/cors.spec.ts` | 1 | Headers CORS |
| | `main/middlewares/content-type.spec.ts` | 1 | Content-Type header |
| | `main/middlewares/body-parsed.spec.ts` | 1 | JSON parsing |
| **Repository** | `repository/users/repository.test.ts` | 3 | Query SQL gerada |
| **Services** | `services/users/authenticate/service.test.ts` | 4 | Login: repo called, retorno, erros |
| | `services/users/register/service.test.ts` | — | Registro |
| | `services/instances/create/service.test.ts` | 4 | Limite, duplicata, criação, erro Evolution |
| | `services/instances/delete/service.test.ts` | 4 | Not found, not owned, sucesso, resiliência |
| | `services/instances/connect/service.test.ts` | 4 | Not found, not owned, QR code, erro Evolution |
| | `services/messages/sendText/service.test.ts` | 4 | Not found, not owned, envio, erro Evolution |
| **Controllers** | `controllers/login/login.test.ts` | — | Validação + mapeamento HTTP |
| | `controllers/register/register.test.ts` | — | Validação + mapeamento HTTP |
| | `controllers/instances/create.test.ts` | 6 | Body ausente, campos, limite, erros, sucesso |
| | `controllers/instances/delete.test.ts` | 5 | Auth, params, not found, not owned, sucesso |
| | `controllers/instances/connect.test.ts` | 6 | Auth, params, not found, not owned, QR, erro |
| | `controllers/messages/sendText.test.ts` | 8 | Body, auth, to/text, erros, sucesso |
| **Routes** | `main/routes/register-routes.spec.ts` | 1 | Teste de integração da rota |
| | `main/routes/login.routes.spec.ts` | 1 | Teste de integração da rota |

### Comandos

```bash
npm test                          # todos os testes
npx jest --testPathPattern="sendText"  # filtra por nome
npx jest --coverage               # com relatório de cobertura
```

---

## 11. Fluxograma — Login Completo

```
┌──────────┐     ┌─────────────┐     ┌───────────────────┐
│ Cliente  │────▶│ POST /login │────▶│ LoginController   │
│ {email,  │     └─────────────┘     │ .handle(request)  │
│ password}│                          └────────┬──────────┘
└──────────┘                                   │
                                               ▼
                              ┌────────────────────────────┐
                              │ Valida body.email          │
                              │ Valida body.password       │
                              │ Ausente? → 400 MissingParam│
                              └────────────────────────────┘
                                               │
                                               ▼
                              ┌────────────────────────────┐
                              │ AuthenticateUserService    │
                              │ .execute({email, password})│
                              └────────────────────────────┘
                                               │
                          ┌────────────────────┼────────────────────┐
                          ▼                    ▼                    ▼
              ┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐
              │ Repository       │  │ PasswordProtect  │  │ CredentialSigner │
              │ findRegister     │  │ .compare()       │  │ .sign(userId)    │
              │ bylogin(email)   │  │ bcrypt           │  │ JWT              │
              └──────────────────┘  └──────────────────┘  └──────────────────┘
                          │                    │                    │
                          ▼                    ▼                    ▼
              ┌──────────────────────────────────────────────────────────┐
              │ null? → QueryNotFound(email)  → Controller → 404         │
              │ !compare? → PasswordDontMatch → Controller → 401         │
              │ OK → {ok:true, token}         → Controller → 200 {token} │
              └──────────────────────────────────────────────────────────┘
```

---

## 12. Lista Completa de Erros de Negócio

| Erro | Camada | HTTP Status | Significado |
|---|---|---|---|
| `InvalidEmailError` | Domain | 400 | Email não passa regex |
| `InvalidNameError` | Domain | 400 | Nome vazio |
| `MissingParamError` | Controller | 400 | Campo obrigatório ausente |
| `QueryNotFound` | Service | 404 | Usuário não encontrado |
| `PasswordDontMatch` | Service | 401 | Senha incorreta |
| `UserAlreadyExists` | Service | 400 | Email/CPF já cadastrado |
| `InstanceLimitReached` | Service | 400 | Limite de instâncias ou nome duplicado |
| `InstanceNotFound` | Service | 404 | Instância não existe |
| `InstanceNotOwned` | Service | 403 | Instância pertence a outro usuário |
| `DuplicatedRegister` | Repository | 400 | Violação de unique constraint |
| `RepositoryError` | Repository | 500 | Erro de banco de dados |
| `EvolutionApiError` | Infra | 500 | Evolution API retornou erro |

---

## 13. Princípios de Design

1. **Domain-Driven Design (DDD) tático** — Entities, Value Objects, Repository pattern
2. **Clean Architecture** — dependências apontam para dentro
3. **Dependency Inversion** — domain define portas (interfaces); infra implementa
4. **Error as Values** — erros de negócio são retornados, não lançados
5. **Composition Root** — factories em `main/factories/` são o único ponto de wiring
6. **Convention over Configuration** — auto-discovery de rotas, barrel exports

---

## 14. Fluxo de Processamento de Leads — Webhook Evolution

### Conceito

Quando a Evolution API envia um webhook do tipo `message.upsert`, o back-end extrai o `remoteJid` (identificador único do contato no WhatsApp) e o nome da instância para determinar o **estado do lead** no banco de dados.

### Máquina de Estados do Lead

```
┌──────────┐     message.upsert     ┌─────────────────┐
│ INICIAR  │◄──────────────────────│ Lead NÃO existe  │
│ (estado  │                        │ no banco         │
│  virtual) │                        └─────────────────┘
└────┬─────┘
     │ INSERT status='em_atendimento'
     ▼
┌──────────────────┐
│ EM_ATENDIMENTO   │──► Lead está no funil, próximos passos automatizados
└──────┬───────────┘
       │
       │ (humano assume conversa)
       ▼
┌──────────────────┐
│ HUMANO           │──► Humano conversando, automação pausada (negligencia ações)
└──────┬───────────┘
       │
       │ (conversa encerrada)
       ▼
┌──────────────────┐
│ FINALIZADO       │──► Lead concluído, nenhuma ação pendente
└──────────────────┘
```

### Fluxograma do ProcessWebhookService

```
┌──────────────────────┐
│ Evolution API        │
│ POST /webhooks/      │
│ evolution            │
└──────────┬───────────┘
           │ body: { event, data, instance }
           ▼
┌──────────────────────────────────────────────┐
│ ProcessWebhookService.execute(body)           │
│                                                │
│ 1. event !== "message.upsert"?                │
│    └── SIM → return { action: "ignored" }     │
│                                                │
│ 2. Extrai remoteJid (data.key.remoteJid)      │
│    Extrai instanceName (instance)              │
│    └── ausente? → return { action: "ignored" }│
│                                                │
│ 3. leadRepository.findByRemoteJid(remoteJid)  │
│    ┌──────────────────────────────────────────┐│
│    │ PostgreSQL: SELECT * FROM leads          ││
│    │ WHERE remote_jid = $1                    ││
│    └──────────────────────────────────────────┘│
│                                                │
│ 4. Decisão:                                    │
│    ┌─ null (lead não existe)                  │
│    │  └── INSERT status="em_atendimento"      │
│    │      return { action: "iniciar" }        │
│    │                                           │
│    └─ lead existe                             │
│       └── return {                            │
│            action: lead.status                │
│            (em_atendimento | humano |         │
│             finalizado)                       │
│          }                                     │
└──────────────────────────────────────────────┘
```

### Decisão por Estado (resumo)

| Estado retornado | Significado | Ação esperada do caller |
|---|---|---|
| `iniciar` | Lead NUNCA foi visto — acabou de ser criado com status `em_atendimento` | Iniciar funil de atendimento |
| `em_atendimento` | Lead já existe e está no funil | Continuar ou repetir etapa do funil |
| `humano` | Um humano assumiu a conversa | **Não fazer nada** — pausar automação |
| `finalizado` | Lead já foi concluído | **Não fazer nada** — lead encerrado |

### Estrutura de arquivos (novos)

```
src/
├── domain/ports/
│   └── LeadRepository.ts          # Interface ILeadRepository
├── repository/leads/
│   └── Repository.ts              # Implementação PostgreSQL
├── migrations/
│   └── createLeads.ts             # CREATE TABLE leads
├── services/webhooks/process/
│   └── service.ts                 # ProcessWebhookService (modificado)
└── main/factories/
    └── makeEvolutionWebhookController.ts  # Wiring (modificado)
```

### Padrão de dependências

```
domain/ports/LeadRepository.ts     ◄── define a interface (porta)
        ▲
        │ implements
        │
repository/leads/Repository.ts     ◄── implementação PostgreSQL
        ▲
        │ injected via constructor
        │
services/webhooks/process/service.ts  ◄── lógica de negócio
        ▲
        │ instantiated by
        │
main/factories/makeEvolutionWebhookController.ts  ◄── composition root
```