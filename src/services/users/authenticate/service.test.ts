import { AuthenticateUserService } from './service'
import { UserRepositoryInMemory } from '../../../repository/users/in-memory'
import { BcryptAdapter } from '../../../infra/bcrypt/bcrypt'
import { QueryNotFound } from '../../errors/QueryNotFound'
import { PasswordDontMatch } from '../../errors/PasswordDontMatch'

const makeCredentialSignerMock = () => ({
    sign: jest.fn().mockReturnValue('jwt_token_fake'),
    verify: jest.fn()
})

describe('Test UserServices cases', () => {

    test('Ensure UserRepository has called with correct params', async () => {
        const fakeRepo = new UserRepositoryInMemory()
        const spyRepoMemory = jest.spyOn(fakeRepo, 'findRegisterbylogin')
        const credentialSignerMock = makeCredentialSignerMock()
        const sut = new AuthenticateUserService(new BcryptAdapter(), fakeRepo, credentialSignerMock)

        const data = {
            email: 'pepe@gmail.com',
            password: 'testmockado'
        }

        await sut.execute(data)

        expect(spyRepoMemory).toHaveBeenCalledWith({ email: data.email })
    })


    test('Ensure UserRepository return correct params', async () => {
        const fakeRepo = new UserRepositoryInMemory()
        const spyRepoMemory = jest.spyOn(fakeRepo, 'findRegisterbylogin')
        const credentialSignerMock = makeCredentialSignerMock()
        const sut = new AuthenticateUserService(new BcryptAdapter(), fakeRepo, credentialSignerMock)

        const data = {
            email: 'pepe@gmail.com',
            password: 'testmockado'
        }

        await sut.execute(data)

        const returnSpyRepoMemory = await spyRepoMemory.mock.results[0].value

        expect(returnSpyRepoMemory).toEqual(expect.objectContaining({
            userId: 'user_id_fake'
        }))
    })



    test('Ensure AuthenticateService return error if data no match', async () => {
        const fakeRepo = new UserRepositoryInMemory()
        const credentialSignerMock = makeCredentialSignerMock()
        const sut = new AuthenticateUserService(new BcryptAdapter(), fakeRepo, credentialSignerMock)

        const data = {
            email: 'pepe@gmail.com',
            password: 'senhaerrada'
        }

        const result = await sut.execute(data)

        expect(result).toEqual(new PasswordDontMatch())
    })

    test('Ensure AuthenticateService return QueryNotFound if email no match', async () => {
        const fakeRepo = new UserRepositoryInMemory()
        const credentialSignerMock = makeCredentialSignerMock()
        const sut = new AuthenticateUserService(new BcryptAdapter(), fakeRepo, credentialSignerMock)

        const data = {
            email: 'errado@gmail.com',
            password: 'testmockado'
        }

        const result = await sut.execute(data)

        expect(result).toEqual(new QueryNotFound('errado@gmail.com'))
    })

    test('Ensure AuthenticateService returns { ok: true, token } on success', async () => {
        const fakeRepo = new UserRepositoryInMemory()
        const credentialSignerMock = makeCredentialSignerMock()
        const sut = new AuthenticateUserService(new BcryptAdapter(), fakeRepo, credentialSignerMock)

        const data = {
            email: 'pepe@gmail.com',
            password: 'testmockado'
        }

        const result = await sut.execute(data)

        expect(result).toEqual({ ok: true, token: 'jwt_token_fake' })
        expect(credentialSignerMock.sign).toHaveBeenCalledWith('user_id_fake')
    })
})