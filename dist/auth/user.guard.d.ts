import { CanActivate, ExecutionContext } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { UserService } from "src/user/user.service";
import { AdminService } from "../admin/admin.service";
export declare class userGuard implements CanActivate {
    private jwtService;
    private adminService;
    private userService;
    constructor(jwtService: JwtService, adminService: AdminService, userService: UserService);
    canActivate(context: ExecutionContext): Promise<boolean>;
}
