import { LoginController } from "./LoginController.ts"


describe("LoginController date validy cases", () => {
    
    test("Ensure return 400 if no login is provided ", () => {

        const sut = new LoginController();

       const request = {
        body: {password: 'pepe'}
       } 

       const response =  sut.handle(request)

       expect(response.statusCode).toBe(400)
    })
})