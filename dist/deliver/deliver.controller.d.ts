import { DeliverService } from "./deliver.service";
import { CreateDeliverDto } from "./dto/create-deliver.dto";
import { UpdateDeliverDto } from "./dto/update-deliver.dto";
export declare class DeliverController {
    private readonly deliverService;
    constructor(deliverService: DeliverService);
    create(createDeliverDto: CreateDeliverDto): Promise<import("./entities/deliver.entity").Deliver>;
    findAll(): Promise<import("./entities/deliver.entity").Deliver[]>;
    findOne(id: string): Promise<import("./entities/deliver.entity").Deliver>;
    update(id: string, updateDeliverDto: UpdateDeliverDto): Promise<[affectedCount: number]>;
    remove(id: string): Promise<number>;
}
