import { BranchService } from "./branch.service";
import { CreateBranchDto } from "./dto/create-branch.dto";
import { UpdateBranchDto } from "./dto/update-branch.dto";
export declare class BranchController {
    private readonly branchService;
    constructor(branchService: BranchService);
    create(createBranchDto: CreateBranchDto): Promise<import("./entities/branch.entity").Branch>;
    findAll(): Promise<import("./entities/branch.entity").Branch[]>;
    findOne(id: string): Promise<import("./entities/branch.entity").Branch>;
    update(id: string, updateBranchDto: UpdateBranchDto): Promise<import("./entities/branch.entity").Branch>;
    remove(id: string): Promise<number>;
}
