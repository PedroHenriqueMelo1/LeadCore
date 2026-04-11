import { MissingParamError } from "../errors/MissingFieldError.ts";
import { LoginController } from "./LoginController.ts"


describe("LoginController date validy cases", () => {
    
    test("Ensure return 400 if no email is provided ", () => {

        const sut = new LoginController();

       const request = {
        body: {password: 'pepe'}
       } 

       const response =  sut.handle(request)

       expect(response.statusCode).toBe(400)
       expect(response.body).toEqual(new MissingParamError("email"))
    })


       test("Ensure return 400 if no password is provided ", () => {

        const sut = new LoginController();

       const request = {
        body: {email: 'pepe@gmail.com'}
       } 

       const response =  sut.handle(request)

       expect(response.statusCode).toBe(400)
       expect(response.body).toEqual(new MissingParamError("password"))
    })
})