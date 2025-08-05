import { CreateDeliverDto } from "./dto/create-deliver.dto";
import { UpdateDeliverDto } from "./dto/update-deliver.dto";
import { Deliver } from "./entities/deliver.entity";
export declare class DeliverService {
    private driverRepo;
    constructor(driverRepo: typeof Deliver);
    create(createDeliverDto: CreateDeliverDto): Promise<Deliver>;
    findAll(): Promise<Deliver[]>;
    findOne(id: number): Promise<Deliver>;
    update(id: number, updateDeliverDto: UpdateDeliverDto): Promise<[affectedCount: number]>;
    remove(id: number): Promise<number>;
}
