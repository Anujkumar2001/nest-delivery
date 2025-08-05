import { Model } from "sequelize-typescript";
import { User } from "../../user/entities/user.entity";
export declare class Card extends Model<Card> {
    id: number;
    user_id: number;
    card_type: string;
    number: string;
    month: number;
    year: number;
    user: User;
}
