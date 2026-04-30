import { UserInput } from './protocol'
import { UserEntity } from './user'
import { NameVO, InvalidNameError } from './name'
import { EmailVO, InvalidEmailError } from './email'

describe('UserEntity', () => {
  describe('NameVO', () => {
    it('should create NameVO with valid name', () => {
      const name = NameVO.create('John Doe')
      expect(name).toBeInstanceOf(NameVO)
      expect((name as NameVO).value).toBe('John Doe')
    })

    it('should return InvalidNameError for empty name', () => {
      const name = NameVO.create('')
      expect(name).toBeInstanceOf(InvalidNameError)
    })

    it('should return InvalidNameError for whitespace only', () => {
      const name = NameVO.create('   ')
      expect(name).toBeInstanceOf(InvalidNameError)
    })

    it('should trim the name value', () => {
      const name = NameVO.create('  John Doe  ')
      expect((name as NameVO).value).toBe('John Doe')
    })
  })

  describe('EmailVO', () => {
    it('should create EmailVO with valid email', () => {
      const email = EmailVO.create('test@example.com')
      expect(email).toBeInstanceOf(EmailVO)
      expect((email as EmailVO).value).toBe('test@example.com')
    })

    it('should return InvalidEmailError for invalid email', () => {
      const email = EmailVO.create('invalid-email')
      expect(email).toBeInstanceOf(InvalidEmailError)
    })

    it('should return InvalidEmailError for email without @', () => {
      const email = EmailVO.create('test.example.com')
      expect(email).toBeInstanceOf(InvalidEmailError)
    })

    it('should lowercase the email value', () => {
      const email = EmailVO.create('TEST@EXAMPLE.COM')
      expect((email as EmailVO).value).toBe('test@example.com')
    })
  })

  describe('UserEntity.create', () => {
    const validProps = {
      name: 'John Doe',
      cpf: '12345678900',
      email: 'john@example.com',
      password: 'Password123',
      passwordConfirmation: 'Password123'
    }

    it('should create UserEntity with valid data', () => {
      const result = UserEntity.create(validProps)
      expect(result).toBeInstanceOf(UserEntity)
      if (result instanceof UserEntity) {
        expect(result.name.value).toBe('John Doe')
        expect(result.email.value).toBe('john@example.com')
        expect(result.cpf).toBe('12345678900')
      }
    })

    it('should return InvalidNameError when name is invalid', () => {
      const props = { ...validProps, name: '' }
      const result = UserEntity.create(props)
      expect(result).toBeInstanceOf(InvalidNameError)
    })

    it('should return InvalidEmailError when email is invalid', () => {
      const props = { ...validProps, email: 'invalid' }
      const result = UserEntity.create(props)
      expect(result).toBeInstanceOf(InvalidEmailError)
    })
  })
})