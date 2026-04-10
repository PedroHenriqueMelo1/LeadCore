import pool from "../config/database";


export class UserRepository {


    async GetRegister(queryData: any) {
      const {login, password} = queryData
        try {
       const query_result = await pool.query(
        'SELECT * FROM users WHERE login = $1 AND password = $2',
        [login, password]
        )

        return query_result
        }
        catch(err) {
                console.log(`Deu erro deu merda ${err}`)
        }
    }
}