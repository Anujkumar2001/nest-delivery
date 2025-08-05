import { FoodService } from "./food.service";
import { CreateFoodDto } from "./dto/create-food.dto";
import { UpdateFoodDto } from "./dto/update-food.dto";
export declare class FoodController {
    private readonly foodService;
    constructor(foodService: FoodService);
    create(createFoodDto: CreateFoodDto, photo: any): Promise<import("./entities/food.entity").Food>;
    findAll(): Promise<import("./entities/food.entity").Food[]>;
    findOne(id: string): Promise<import("./entities/food.entity").Food>;
    update(id: string, updateFoodDto: UpdateFoodDto, photo: any): Promise<import("./entities/food.entity").Food>;
    remove(id: string): Promise<number>;
}
