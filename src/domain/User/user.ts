import { UserInput } from './protocol'
import { NameVO } from './name'
import { EmailVO } from './email'
import { InvalidNameError } from './name'
import { InvalidEmailError } from './email'

export class UserEntity {
  private constructor(
    public readonly name: NameVO,
    public readonly cpf: string,
    public readonly email: EmailVO,
    public readonly password: string,
    public readonly passwordConfirmation: string
  ) {}

  static create(props: UserInput): UserEntity | InvalidNameError | InvalidEmailError {
    const nameVO = NameVO.create(props.name)
    if (nameVO instanceof InvalidNameError) return nameVO

    const emailVO = EmailVO.create(props.email)
    if (emailVO instanceof InvalidEmailError) return emailVO

    return new UserEntity(
      nameVO,
      props.cpf,
      emailVO,
      props.password,
      props.passwordConfirmation
    )
  }
}