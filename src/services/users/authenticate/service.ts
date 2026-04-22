import { PasswordProtection } from '../../../domain/providers/PasswordProtection.ts'
import { IUserRepository } from '../../../repository/users/protocols/contract.ts'
import { LoginRequest } from '../protocols/LoginRequestData.ts'
import { QueryNotFound } from '../../errors/QueryNotFound.ts'
import { PasswordDontMatch } from '../../errors/PasswordDontMatch.ts'
import { CredentialSignerPort } from '../../../domain/ports/CredentialAcessSigner.ts'
import { IAuthenticateUserService, AuthResult } from '../protocols/IAuthenticateUserService.ts'

export class AuthenticateUserService implements IAuthenticateUserService {
    private passwordProtection: PasswordProtection
    private repository: IUserRepository
    private credentialSigner: CredentialSignerPort

    constructor(
        passwordProtection: PasswordProtection,
        userRepository: IUserRepository,
        credentialSigner: CredentialSignerPort
    ) {
        this.passwordProtection = passwordProtection
        this.repository = userRepository
        this.credentialSigner = credentialSigner
    }

    async execute(data: LoginRequest): Promise<AuthResult> {
        const { password, email } = data

        const consultResult = await this.repository.findRegisterbylogin({ email })

        if (!consultResult?.hashedPassword) {
            return new QueryNotFound(`${email}`)
        }

        const { hashedPassword } = consultResult

        const passwordCompare = await this.passwordProtection.compare(password, hashedPassword)


        if (!passwordCompare) {
            return new PasswordDontMatch()
        }

        const token = this.credentialSigner.sign(consultResult.userId)

        return { ok: true, token }
    }
}