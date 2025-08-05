import { Model } from "sequelize-typescript";
import { Address } from "../../address/entities/address.entity";
import { Card } from "../../card/entities/card.entity";
export declare class User extends Model<User> {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    phone_number: string;
    profile_image: string;
    addresses: Address[];
    cards: Card[];
}
