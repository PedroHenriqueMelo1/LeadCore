import { AuthenticateUserService } from "./AuthenticateUserService";
import { UserRepositoryInMemory } from "../../../repository/users/IUserRepository-in-memory";
import { BcryptAdapter } from "../../../infra/bcrypt/bcrypt";

describe('Test UserServices cases', () => {

    test('Ensure UserRepository has called with correct params', async () => {
        const fakeRepo = new UserRepositoryInMemory()
        const spyRepoMemory = jest.spyOn(fakeRepo, "fidnregisterbylogin")
        const sut = new AuthenticateUserService(new BcryptAdapter(), fakeRepo)
          
        const data = {
            login: "pepe",
            password: "testmockado"
        }

     await sut.execute(data)

       
       expect(spyRepoMemory).toHaveBeenCalledWith(data.login)
    })


    test('Ensure UserRepository return correct params', async () => {
        const fakeRepo = new UserRepositoryInMemory()
        const spyRepoMemory = jest.spyOn(fakeRepo, "fidnregisterbylogin")
        const sut = new AuthenticateUserService(new BcryptAdapter(), fakeRepo)
          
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
        const sut = new AuthenticateUserService(new BcryptAdapter(), fakeRepo)
          
        const data = {
            login: "pepe12",
            password: "testmockado"
        }

       const  search_result = await sut.execute(data)

       
       expect(search_result).toEqual(new Error("Not found")) // Aqui validei se o serviço iria retornar uma instância de erro
       // caso não encontrasse nenhum registro que batesse com o login.
      

    })


    test('Ensure AuthenticateService return error if data no match', async () => {
        const fakeRepo = new UserRepositoryInMemory()
        const spyRepoMemory = jest.spyOn(fakeRepo, "fidnregisterbylogin")
        const sut = new AuthenticateUserService(new BcryptAdapter(), fakeRepo)
          
        const data = {
            login: "pepe12",
            password: "testmockado"
        }

       const  search_result = await sut.execute(data)

       
       expect(search_result).toEqual(new Error("Not found")) // Aqui validei se o serviço iria retornar uma instância de erro
       // caso não encontrasse nenhum registro que batesse com o login.
      

    })


     test('Ensure PasswordHasher has called with correct params', async () => {
        const implementBcrypter = new BcryptAdapter()
        const spyRepoMemory = jest.spyOn(implementBcrypter, "compare")
        const sut = new AuthenticateUserService(implementBcrypter, new UserRepositoryInMemory())
          
        const data = {
            login: "pepe",
            password: "testmockado"
        }

      await sut.execute(data)

      
       expect(spyRepoMemory).toHaveBeenCalledWith(data.password, expect.anything())
      

    })



    
     test('Ensure PasswordHasher return a boolean', async () => {
        const implementBcrypter = new BcryptAdapter()
        const spyRepoMemory = jest.spyOn(implementBcrypter, "compare")
        const sut = new AuthenticateUserService(implementBcrypter, new UserRepositoryInMemory())
          
        const data = {
            login: "pepe",
            password: "testmockado"
        }

      await sut.execute(data)

      const spyBCryptResult = await spyRepoMemory.mock.results[0].value

      
        expect(spyBCryptResult).toBeTruthy()
      

    })



    test('Ensure PasswordHasher return a error if password not matchs', async () => {
        const implementBcrypter = new BcryptAdapter()
        const spyRepoMemory = jest.spyOn(implementBcrypter, "compare")
        const sut = new AuthenticateUserService(implementBcrypter, new UserRepositoryInMemory())
          
        const data = {
            login: "pepe",
            password: "testmockado32"
        }

       const search_result =  await sut.execute(data)

       expect(search_result).toEqual(new Error("Password doesn't match"))

   
      
      

    })
})