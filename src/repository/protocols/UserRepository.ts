import { LoginDTO } from "./UserRepositoryDTO";

export interface UserRepository {

     fidnregisterbylogin(queryData: LoginDTO): Promise<any>



     
}