import { Model } from "sequelize-typescript";
import { User } from "../../user/entities/user.entity";
import { Deliver } from "../../deliver/entities/deliver.entity";
import { Address } from "../../address/entities/address.entity";
import { Food } from "../../food/entities/food.entity";
export declare class Order extends Model<Order> {
    id: number;
    user_id: number;
    deliver_id: number;
    address_id: number;
    date: Date;
    food: number;
    number_of_food: number;
    total_amount: number;
    comment: string;
    status: "PENDING" | "PAID" | "CANCELLED";
    user: User;
    deliver: Deliver;
    address: Address;
    foodd: Food;
}
