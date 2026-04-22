import { UserDataToQuery } from "./query-data";

export interface IUserRepository {

     findRegisterbylogin(data: UserDataToQuery): Promise<any>



     
}