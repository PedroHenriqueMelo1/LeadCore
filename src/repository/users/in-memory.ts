// Utilizar somente para testes
// Beneficios: desacoplar o uso do banco de dado real.

import { IUserRepository } from "./protocols/contract.ts";
import { UserDataToQuery } from "./protocols/query-data.ts";


type User = {
   email: string
   hashedPassword: string
}

export class UserRepositoryInMemory implements IUserRepository {
   private users: User[] = [{email: "pepe@gmail.com", hashedPassword: "$2b$10$8B4kxizUr2qeNEMcykf2e.Vl4irg5E0OWdBqeWAyQJfY.rCcaqu5S"}]

   constructor() {

   }

   findRegisterbylogin(data: UserDataToQuery): Promise<any> {
        
      

        const userFound = this.users.find(user => user.email === data.email)




        return Promise.resolve(userFound)
   }
}