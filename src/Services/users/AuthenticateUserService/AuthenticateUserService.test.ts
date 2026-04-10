import { AuthenticateUserService } from "./AuthenticateUserService";
import { BcryptAdapter } from "../../../infra/bcrypt/bcrypt";

describe('Test UserServices cases', () => {

    test('Ensure PassWordProtection hash has called in service', async () => {
        const bcrypteradapter = new BcryptAdapter()

        const compareSpy = jest.spyOn(bcrypteradapter, 'hash') // espiando comportamento do método compare do adapter.

        const sut = new AuthenticateUserService(bcrypteradapter) // injetando implementação concreta pois oferece um baixo impacto na aplicação.

    })
})