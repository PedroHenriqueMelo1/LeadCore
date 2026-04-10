import { LoginDTO } from "./UserRepositoryDTO";
import {userRepository} from './UserRepository'

export interface userRepository {

     fidnregisterbylogin(queryData: LoginDTO): Promise<any>



     
}