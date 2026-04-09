import { MissingParamError } from "../helpers/MissingFieldError"
import { Controller } from "../protocols/Controller"

export class LoginController implements Controller {
  
    handle(request: any) {
      const {body} = request 

      const fields = ['login', 'password']

      for(const field of fields) {
         if(!body[field]) {
            return {
                statusCode: 400,
                body: new MissingParamError(field)
            }
         }
      }

    return {
        statusCode: 200,
        body: {
            message: 'Ok'
        }
    }
    }
}