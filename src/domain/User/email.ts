export class EmailVO {
  private constructor(public readonly value: string) {}

  static create(email: string): EmailVO | InvalidEmailError {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!email || !emailRegex.test(email)) {
      return new InvalidEmailError()
    }
    return new EmailVO(email.toLowerCase())
  }
}

export class InvalidEmailError extends Error {
  constructor() {
    super('Invalid email')
    this.name = 'InvalidEmailError'
  }
}