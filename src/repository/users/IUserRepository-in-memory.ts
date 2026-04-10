// Utilizar somente para testes
// Beneficios: desacoplar o uso do banco de dado real.

import { userRepository } from "./protocols/UserRepository";
import { UserRepositoryLogin } from "./protocols/UserRepositoryDTO";

export class UserRepositoryInMemory implements userRepository {
   private users: string[] = ["pepe"]

   constructor() {

   }

   fidnregisterbylogin(loginData: UserRepositoryLogin): Promise<any> {
        

        const userFound = this.users.find(user => user === loginData)

        return Promise.resolve(userFound)
   }
}