import pool from "../../config/database";
import { LoginDTO } from "./protocols/UserRepositoryDTO";


export class UserRepository implements UserRepository{


    async findregisterbylogin(queryData: LoginDTO) {
      const {login} = queryData
        try {
       const query_result = await pool.query(
        'SELECT * FROM users WHERE login = $1',
        [login]
        )

        return query_result
        }
        catch(err) {
                 new Error(`Erro no repositório + ${err}`,)
        }
    }
}