import {UserRepository} from './IUserRepository'

describe("Suit case for Repository Users", () => {
    test("Ensure pg pool return data", async () => {
        const sut = new UserRepository()

        const repository_consult = await sut.findregisterbylogin({login: 'john_doe', password: '123456'})

        expect(repository_consult?.rowCount).toBe(1)
    })
})


// Aqui vamos fazer um teste usando a implementação real, acredito que se testarmos primeiro a implementação e estiver funcionando 
// no teste de integração vai ser muito mais fácil para mockar e testar a implementação já que vamos ter validado o teste com a implementação real.