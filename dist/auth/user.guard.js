"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userGuard = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const user_service_1 = require("../user/user.service");
const admin_service_1 = require("../admin/admin.service");
let userGuard = class userGuard {
    constructor(jwtService, adminService, userService) {
        this.jwtService = jwtService;
        this.adminService = adminService;
        this.userService = userService;
    }
    async canActivate(context) {
        const req = context.switchToHttp().getRequest();
        try {
            const id = +req.params.id || +req.body.user_id;
            console.log(id);
            const authHeader = req.headers.authorization;
            if (!authHeader) {
                throw new common_1.UnauthorizedException("4O4 N0t F0UND");
            }
            const bearer = authHeader.split(" ")[0];
            const token = authHeader.split(" ")[1];
            if (!token && !bearer) {
                throw new common_1.UnauthorizedException("404 N0T FOUND");
            }
            const user = this.jwtService.verify(token);
            if (user.role === "ADMIN") {
                const admin = await this.adminService.findOne(user.sub);
                if (admin) {
                    if (admin.is_verified) {
                        return true;
                    }
                }
            }
            const checkUser = await this.userService.findOne(user.sub);
            if (user.sub != id || checkUser.id != id) {
                throw new common_1.UnauthorizedException("404 NOT F0UND!");
            }
            return true;
        }
        catch (e) {
            console.log(e);
            throw new common_1.UnauthorizedException("4O4 NOT FOUND");
        }
    }
};
exports.userGuard = userGuard;
exports.userGuard = userGuard = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [jwt_1.JwtService,
        admin_service_1.AdminService,
        user_service_1.UserService])
], userGuard);
//# sourceMappingURL=user.guard.js.map