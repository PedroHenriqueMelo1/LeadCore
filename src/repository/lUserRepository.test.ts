import {UserRepository} from './IUserRepository'

describe("Suit case for Repository Users", () => {
    test("Ensure pg pool return data", async () => {
        const sut = new UserRepository()

        const repository_consult = await sut.GetRegister({login: 'john_doe', password: '123456'})

        expect(repository_consult?.rowCount).toBe(undefined)
    })
})