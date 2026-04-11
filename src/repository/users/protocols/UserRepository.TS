import { UserRepositoryLogin } from "./UserRepositoryDTO";

export interface userRepository {

     findregisterbylogin(login: UserRepositoryLogin): Promise<any>



     
}