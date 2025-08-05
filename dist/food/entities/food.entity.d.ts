import { Model } from "sequelize-typescript";
import { Restaurant } from "../../restaurant/entities/restaurant.entity";
export declare class Food extends Model<Food> {
    id: number;
    name: string;
    description: string;
    photo: string;
    price: number;
    restaurant_id: number;
    restaurant: Restaurant;
    branch_id: number;
    branch: Restaurant;
}
