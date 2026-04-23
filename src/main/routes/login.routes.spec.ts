import request from 'supertest'
import app from '../config/app'

describe("Login Routes", () => {
    test("Should return a token on sucess", async () => {

        await request(app)
        .post('/api/login')
        .send({
            email: 'pha.melo32@gmail.com',
            password: 'Pedro95590@'
        })
        .expect(200)
    })
})