import { UserDataToQuery } from "./query-data";
import { UserEntity } from "../../../domain/User/user.ts";

export interface IUserRepository {

    findRegisterbylogin(data: UserDataToQuery): Promise<{ userId: string; hashedPassword: string } | null>;

    create(user: UserEntity, hashedPassword: string): Promise<{ userId: string }>;
}