import { InstanceRepository } from '../../repository/instances/Repository'

export const makeInstanceRepository = (): InstanceRepository => {
    return new InstanceRepository()
}