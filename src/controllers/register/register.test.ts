import { MissingParamError } from '../errors/MissingFieldError'
import { RegisterController } from './register'
import { InvalidEmailError } from '../../domain/User/email'
import { InvalidNameError } from '../../domain/User/name'

const makeRegisterServiceMock = () => ({
    execute: jest.fn()
})

describe('RegisterController', () => {
  describe('Validation', () => {
    it('should return 400 if name is missing', async () => {
      // arrange
      const serviceMock = makeRegisterServiceMock()
      const sut = new RegisterController(serviceMock as any)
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

    it('should return 400 if email is invalid', async () => {
      // arrange
      const serviceMock = makeRegisterServiceMock()
      serviceMock.execute.mockResolvedValue(new InvalidEmailError())
      const sut = new RegisterController(serviceMock as any)
      const request = {
        body: {
          name: 'any_name',
          cpf: '12345678900',
          email: 'invalid-email',
          password: 'Password123',
          passwordConfirmation: 'Password123'
        }
      }
      // act
      const result = await sut.handle(request)
      // assert
      expect(result.statusCode).toBe(400)
      expect(result.body).toBeInstanceOf(InvalidEmailError)
    })

    it('should return 400 if name is empty', async () => {
      // arrange
      const serviceMock = makeRegisterServiceMock()
      serviceMock.execute.mockResolvedValue(new InvalidNameError())
      const sut = new RegisterController(serviceMock as any)
      const request = {
        body: {
          name: '   ',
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
      expect(result.body).toBeInstanceOf(InvalidNameError)
    })
  })
})