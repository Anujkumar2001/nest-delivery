import { FilesService } from "../files/files.service";
import { CreateFoodDto } from "./dto/create-food.dto";
import { UpdateFoodDto } from "./dto/update-food.dto";
import { Food } from "./entities/food.entity";
export declare class FoodService {
    private foodRepo;
    private fileService;
    constructor(foodRepo: typeof Food, fileService: FilesService);
    create(createFoodDto: CreateFoodDto, photo: any): Promise<Food>;
    findAll(): Promise<Food[]>;
    findOne(id: number): Promise<Food>;
    update(id: number, updateFoodDto: UpdateFoodDto, photo: any): Promise<Food>;
    remove(id: number): Promise<number>;
}
