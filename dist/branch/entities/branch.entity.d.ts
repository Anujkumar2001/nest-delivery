import { Model } from "sequelize-typescript";
import { Food } from "../../food/entities/food.entity";
import { Restaurant } from "../../restaurant/entities/restaurant.entity";
export declare class Branch extends Model<Branch> {
    id: number;
    name: string;
    location: string;
    restaurant_id: number;
    restaurant: Restaurant;
    foods: Food[];
}
