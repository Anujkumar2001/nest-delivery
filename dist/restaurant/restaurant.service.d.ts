import { CreateRestaurantDto } from "./dto/create-restaurant.dto";
import { UpdateRestaurantDto } from "./dto/update-restaurant.dto";
import { Restaurant } from "./entities/restaurant.entity";
import { FilesService } from "../files/files.service";
export declare class RestaurantService {
    private restaurantRepository;
    readonly fileService: FilesService;
    constructor(restaurantRepository: typeof Restaurant, fileService: FilesService);
    create(createRestaurantDto: CreateRestaurantDto, photo: any): Promise<Restaurant>;
    findAll(): Promise<Restaurant[]>;
    findOne(id: number): Promise<Restaurant>;
    update(id: number, updateRestaurantDto: UpdateRestaurantDto, photo: any): Promise<Restaurant>;
    remove(id: number): Promise<number>;
}
