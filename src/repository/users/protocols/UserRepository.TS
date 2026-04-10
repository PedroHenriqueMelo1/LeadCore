import { UserRepositoryLogin } from "./UserRepositoryDTO";

export interface userRepository {

     fidnregisterbylogin(login: UserRepositoryLogin): Promise<any>



     
}