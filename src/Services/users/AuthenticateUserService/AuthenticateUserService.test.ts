import { AuthenticateUserService } from "./AuthenticateUserService";
import { UserRepositoryInMemory } from "../../../repository/users/IUserRepository-in-memory";

describe('Test UserServices cases', () => {

    test('Ensure UserRepository has called with correct params', async () => {
        const fakeRepo = new UserRepositoryInMemory()
        const spyRepoMemory = jest.spyOn(fakeRepo, "fidnregisterbylogin")
        const sut = new AuthenticateUserService(fakeRepo)
          
        const data = {
            login: "pepe",
            password: "testmockado"
        }

     await sut.execute(data)

       
       expect(spyRepoMemory).toHaveBeenCalledWith(data.login)
    })


    test('Ensure UserRepository return a boolean', async () => {
        const fakeRepo = new UserRepositoryInMemory()
        const spyRepoMemory = jest.spyOn(fakeRepo, "fidnregisterbylogin")
        const sut = new AuthenticateUserService(fakeRepo)
          
        const data = {
            login: "pepe",
            password: "testmockado"
        }

       await sut.execute(data)

       const returnSpyRepoMemory = await spyRepoMemory.mock.results[0].value
        
       expect(returnSpyRepoMemory).toEqual(expect.objectContaining({
            login: "pepe"
       })) // expect toEqual ou seja igual há, e object. containing
       // Aqui não estamos fazendo uma comparação exatamente igual, e sim comparando se pelo menos
       // uma propriedade existe no objeto de retorno.
    })



    test('Ensure AuthenticateService return error if data no match', async () => {
        const fakeRepo = new UserRepositoryInMemory()
        const spyRepoMemory = jest.spyOn(fakeRepo, "fidnregisterbylogin")
        const sut = new AuthenticateUserService(fakeRepo)
          
        const data = {
            login: "pepe12",
            password: "testmockado"
        }

       const  search_result = await sut.execute(data)

       
       expect(search_result).toEqual(new Error("Not found")) // Aqui validei se o serviço iria retornar uma instância de erro
       // caso não encontrasse nenhum registro que batesse com o login.
      

    })
})