import { UserDataToQuery } from "./query-data";

export interface IUserRepository {

     findregisterbylogin(data: UserDataToQuery): Promise<any>



     
}