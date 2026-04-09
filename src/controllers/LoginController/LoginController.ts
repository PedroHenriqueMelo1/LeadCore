
export class LoginController {
  
    handle(request: any) {
      const {body} = request 

      const fields = ['login', 'password']

      for(const field of fields) {
         if(!body[field]) {
            return {
                statusCode: 400,
                body: {
                    message: 'Missing login'
                }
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