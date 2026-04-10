import pool from "../config/database";
import { UserDataDTO } from "../Services/users/protocols/UserDataDTO";


export class UserRepository {


    async findregisterbylogin(queryData: UserDataDTO) {
      const {login, password} = queryData
        try {
       const query_result = await pool.query(
        'SELECT * FROM users WHERE login = $1 AND password = $2',
        [login, password]
        )

        return query_result
        }
        catch(err) {
                 new Error(`Erro no repositório + ${err}`,)
        }
    }
}