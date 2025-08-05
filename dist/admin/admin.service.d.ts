import { createAdminDto } from "./dto/adminRegister.dto";
import { UpdateAdminDto } from "./dto/updateAdmin.dto";
import { Admin } from "./entities/admin.entity";
export declare class AdminService {
    private adminRepository;
    constructor(adminRepository: typeof Admin);
    createAdmin(createAdminDto: createAdminDto): Promise<Admin>;
    findAll(): Promise<Admin[]>;
    findOne(id: number): Promise<Admin>;
    update(id: number, updateAdminDto: UpdateAdminDto): Promise<Admin>;
    delete(id: number): Promise<number>;
    getByEmail(email: string): Promise<Admin>;
    verify(id: number): Promise<void>;
    creator(): Promise<void>;
    getByPhone(phone_number: string): Promise<Admin>;
}
