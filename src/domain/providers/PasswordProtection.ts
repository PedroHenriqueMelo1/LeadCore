
export interface PasswordProtection {
    compare(value: string, hashedValue: string): Promise<boolean>

    hash(value: string): Promise<string>
}

// Estamos estabalecendo uma regra de negócio, toda senha precisa ser criptografada, podendo ser registro ou login.
// no dominio temos que evitar nomes técnicos. e sim utilizar intenção e linguagem de negócio