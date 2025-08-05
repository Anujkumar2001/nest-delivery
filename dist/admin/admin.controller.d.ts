import { AdminService } from "./admin.service";
import { UpdateAdminDto } from "./dto/updateAdmin.dto";
export declare class AdminController {
    private adminService;
    constructor(adminService: AdminService);
    getAll(): Promise<import("./entities/admin.entity").Admin[]>;
    getOne(id: any): Promise<import("./entities/admin.entity").Admin>;
    update(updateAdminDto: UpdateAdminDto, id: any): Promise<import("./entities/admin.entity").Admin>;
    deleteAdmin(id: any): Promise<number>;
}
