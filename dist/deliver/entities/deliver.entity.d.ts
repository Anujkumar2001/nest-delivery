import { Model } from "sequelize-typescript";
import { User } from "../../user/entities/user.entity";
export declare class Deliver extends Model<Deliver> {
    id: number;
    user_id: number;
    user: User;
    transport_type: string;
}
