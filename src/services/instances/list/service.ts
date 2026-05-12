import { IInstanceRepository } from '../../../domain/ports/InstanceRepository'

export class ListInstancesService {
    constructor(
        private readonly instanceRepository: IInstanceRepository
    ) {}

    async execute(userId: string) {
        return this.instanceRepository.findByUser(userId)
    }
}