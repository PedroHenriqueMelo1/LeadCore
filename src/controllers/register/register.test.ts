import { MissingParamError } from '../errors/MissingFieldError'
import { RegisterController } from './register'

describe('RegisterController', () => {
  describe('Validation', () => {
    it('should return 400 if name is missing', async () => {
      // arrange
      const sut = new RegisterController()
      const request = {
        body: {
          cpf: '12345678900',
          email: 'any@email.com',
          password: 'Password123',
          passwordConfirmation: 'Password123'
        }
      }
      // act
      const result = await sut.handle(request)
      // assert
      expect(result.statusCode).toBe(400)
      expect(result.body).toBeInstanceOf(MissingParamError)
    })
  })
})