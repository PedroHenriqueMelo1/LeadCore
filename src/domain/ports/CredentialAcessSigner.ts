export interface CredentialSignerPort {
  sign(userId: string): string
}

// Regra de negócio: Todo Usuário que realizar seu Primeiro acesso  deve receber uma credencial de Acesso para consumir recursos autenticados
