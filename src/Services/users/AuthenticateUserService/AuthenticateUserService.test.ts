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

       const result = await sut.execute(data)

       
       
    })
})