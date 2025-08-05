import { Model } from "sequelize-typescript";
import { Branch } from "src/branch/entities/branch.entity";
export declare class Restaurant extends Model<Restaurant> {
    id: number;
    name: string;
    description: string;
    contact_num: string;
    open_time: string;
    close_time: string;
    photo: string;
    branches: Branch[];
}
