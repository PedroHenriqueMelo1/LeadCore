import { LoginRequest } from './LoginRequestData'
import { QueryNotFound } from '../../errors/QueryNotFound'
import { PasswordDontMatch } from '../../errors/PasswordDontMatch'

export type AuthResult = QueryNotFound | PasswordDontMatch | { ok: true; token: string }

export interface IAuthenticateUserService {
    execute(data: LoginRequest): Promise<AuthResult>
}