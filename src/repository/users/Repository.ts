import pool from "../../config/database.ts";
import { UserDataToQuery} from "./protocols/query-data.ts";
import {IUserRepository} from './protocols/contract.ts'


export class UserRepository implements IUserRepository{


    async findregisterbylogin(data: UserDataToQuery) {

       
        try {
       const query_result = await pool.query(
        'SELECT * FROM users WHERE login = $1',
        [data.email]
        )

        return query_result
        }
        catch(err) {
                 new Error(`Erro no repositório + ${err}`,)
        }
    }
}