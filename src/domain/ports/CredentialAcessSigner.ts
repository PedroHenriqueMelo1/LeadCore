export interface CredentialSignerPort {
  sign(userId: string): string
  verify(token: string): { userId: string }
}

// Regra de negócio: Todo Usuário que realizar seu Primeiro acesso  deve receber uma credencial de Acesso para consumir recursos autenticados
