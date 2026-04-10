import pool from "../../config/database";
import { UserRepositoryLogin } from "./protocols/UserRepositoryDTO";


export class UserRepository implements UserRepository{


    async findregisterbylogin(logindata: UserRepositoryLogin) {
      
        try {
       const query_result = await pool.query(
        'SELECT * FROM users WHERE login = $1',
        [logindata]
        )

        return query_result
        }
        catch(err) {
                 new Error(`Erro no repositório + ${err}`,)
        }
    }
}