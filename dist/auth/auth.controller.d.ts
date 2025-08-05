import { CreateUserDto } from "src/user/dto/create-user.dto";
import { AuthService } from "./auth.service";
import { LoginUserDto } from "./dto/login-user.dto";
import { createAdminDto } from "../admin/dto/adminRegister.dto";
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
    login(loginDto: LoginUserDto): Promise<{
        token: string;
        id: number;
    }>;
    register(createUserDto: CreateUserDto, profile_image: any): Promise<{
        token: string;
        id: number;
    }>;
    registerAdmin(createAdminDto: createAdminDto): Promise<{
        token: string;
        id: number;
    }>;
    loginAdmin(loginDto: LoginUserDto): Promise<{
        token: string;
        id: number;
    }>;
    private verifyAdmin;
}
