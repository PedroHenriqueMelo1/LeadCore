import { InstanceRepository } from '../../repository/instances/repository'

export const makeInstanceRepository = (): InstanceRepository => {
    return new InstanceRepository()
}