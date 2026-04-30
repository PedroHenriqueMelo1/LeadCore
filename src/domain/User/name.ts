export class NameVO {
  private constructor(public readonly value: string) {}

  static create(name: string): NameVO | InvalidNameError {
    if (!name || name.trim().length === 0) {
      return new InvalidNameError()
    }
    return new NameVO(name.trim())
  }
}

export class InvalidNameError extends Error {
  constructor() {
    super('Invalid name')
    this.name = 'InvalidNameError'
  }
}