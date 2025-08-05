import { Model } from "sequelize-typescript";
export declare class Admin extends Model<Admin> {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    phone_number: string;
    profile_image: string;
    password: string;
    is_verified: boolean;
    is_creator: boolean;
}
