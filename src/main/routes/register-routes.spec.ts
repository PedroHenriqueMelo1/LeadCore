import request from 'supertest'
import app from '../config/app'

describe("Register Routes", () => {
    test("Should return 200 on register created", async () => {
        const timestamp = Date.now()
        const cpf = timestamp.toString().slice(-11).padStart(11, '0')
        const email = `test_${timestamp}@gmail.com`

        await request(app)
            .post('/api/register')
            .send({
                name: 'Test User',
                cpf: cpf,
                email: email,
                password: 'Teste123!',
                passwordConfirmation: 'Teste123!'
            })
            .expect(200)
            .expect((res) => {
                expect(res.body.message).toBe('register created')
            })
    })
})