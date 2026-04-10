// Utilizar somente para testes
// Beneficios: desacoplar o uso do banco de dado real.


type User = {
   login: string,
   password: string
}

import { userRepository } from "./protocols/UserRepository";
import { UserRepositoryLogin } from "./protocols/UserRepositoryDTO";

export class UserRepositoryInMemory implements userRepository {
   private users: User[  ] = [{login: "pepe", password: "$2b$10$8B4kxizUr2qeNEMcykf2e.Vl4irg5E0OWdBqeWAyQJfY.rCcaqu5S"}]

   constructor() {

   }

   fidnregisterbylogin(loginData: UserRepositoryLogin): Promise<any> {
        

        const userFound = this.users.find(user => user.login === loginData)




        return Promise.resolve(userFound)
   }
}