import request from 'supertest'
import app from '../config/app'

describe("Login Routes", () => {
    test("Should return 404 if not found", async () => {

        await request(app)
        .get('/api/login')
        .send({
            email: 'pha.melo32@gmail.com',
            password: 'Pedro95590@'
        })
        .expect(404)
    })


      test("Should return a token on sucess", async () => {

        await request(app)
        .get('/api/login')
        .send({
            email: 'pha.melo3222@gmail.com',
            password: 'test123'
        })
        .expect(200)
        .expect((res) => {
            expect(res.body.token).toBeTruthy()
        })
    })


    test("Should return a error on datainvalid", async () => {

        await request(app)
        .get('/api/login')
        .send({
            email: 'john_doe@gmail.com',
        })
        .expect(400)
    })
})