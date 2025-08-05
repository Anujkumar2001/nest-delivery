import { Model } from "sequelize-typescript";
import { User } from "../../user/entities/user.entity";
export declare class Address extends Model<Address> {
    id: number;
    user_id: number;
    user: User;
    city: string;
    street: string;
    house: string;
}
