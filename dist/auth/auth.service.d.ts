import { JwtService } from "@nestjs/jwt/dist";
import { CreateUserDto } from "src/user/dto/create-user.dto";
import { UserService } from "src/user/user.service";
import { LoginUserDto } from "./dto/login-user.dto";
import { AdminService } from "../admin/admin.service";
import { createAdminDto } from "../admin/dto/adminRegister.dto";
import { Admin } from "../admin/entities/admin.entity";
import { User } from "../user/entities/user.entity";
export declare class AuthService {
    private userService;
    private jwtService;
    private adminService;
    constructor(userService: UserService, jwtService: JwtService, adminService: AdminService);
    login(loginDto: LoginUserDto): Promise<{
        token: string;
        id: number;
    }>;
    loginAdmin(loginDto: LoginUserDto): Promise<{
        token: string;
        id: number;
    }>;
    register(createUserDto: CreateUserDto, profile_image: any): Promise<{
        token: string;
        id: number;
    }>;
    generateToken(user: User): Promise<string>;
    generateTokenAdmin(user: Admin): Promise<string>;
    private validateUser;
    private validateAdmin;
    registerAdmin(createAdminDto: createAdminDto): Promise<{
        token: string;
        id: number;
    }>;
    verifyAdmin(id: number): Promise<{
        status: string;
        data: {
            is_verified: boolean;
            id: number;
            firstName: string;
            lastName: string;
            email: string;
            phone_number: string;
            profile_image: string;
            password: string;
            is_creator: boolean;
            createdAt?: Date | any;
            updatedAt?: Date | any;
            deletedAt?: Date | any;
            version?: number | any;
            _attributes: Admin;
            dataValues: Admin;
            _creationAttributes: Admin;
            isNewRecord: boolean;
            sequelize: import("sequelize").Sequelize;
            _model: import("sequelize").Model<Admin, Admin>;
        };
    }>;
}
