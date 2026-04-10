import { GetUserService } from "./GetUserService";
import { BcryptAdapter } from "../../../infra/bcrypt/bcrypt";

describe('Test UserServices cases', () => {

    test('Ensure PassWordProtection hash has called in service', async () => {
        const bcrypteradapter = new BcryptAdapter()

        const compareSpy = jest.spyOn(bcrypteradapter, 'hash') // espiando comportamento do método compare do adapter.

        const sut = new GetUserService(bcrypteradapter) // injetando implementação concreta pois oferece um baixo impacto na aplicação.

         const data = {
            login: 'pedro',
            password: 'Pedro95590'
         }

        await  sut.execute(data)

        expect(compareSpy).toHaveBeenCalled()

    })
})