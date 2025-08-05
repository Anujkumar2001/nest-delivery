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
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const exceptions_1 = require("@nestjs/common/exceptions");
const dist_1 = require("@nestjs/jwt/dist");
const user_service_1 = require("../user/user.service");
const bcrypt = require("bcryptjs");
const admin_service_1 = require("../admin/admin.service");
const catchError_1 = require("../catchError");
let AuthService = class AuthService {
    constructor(userService, jwtService, adminService) {
        this.userService = userService;
        this.jwtService = jwtService;
        this.adminService = adminService;
    }
    async login(loginDto) {
        const user = await this.validateUser(loginDto);
        const token = await this.generateToken(user);
        return {
            token,
            id: user.id
        };
    }
    async loginAdmin(loginDto) {
        const admin = await this.validateAdmin(loginDto);
        const token = await this.generateTokenAdmin(admin);
        return {
            token,
            id: admin.id
        };
    }
    async register(createUserDto, profile_image) {
        try {
            if (!profile_image) {
                profile_image = "defaultpic.jpg";
            }
            const candidate = await this.userService.getByEmail(createUserDto.email);
            if (candidate) {
                console.log(candidate);
                throw new exceptions_1.BadRequestException(`${createUserDto.email} emailida uje user bor! Iltimos login qiling!`);
            }
            const hashPassword = await bcrypt.hash(createUserDto.password, 7);
            const user = await this.userService.create(Object.assign(Object.assign({}, createUserDto), { password: hashPassword }), profile_image);
            const token = await this.generateToken(user);
            return {
                token,
                id: user.id
            };
        }
        catch (err) {
            throw new exceptions_1.InternalServerErrorException(err.message);
        }
    }
    async generateToken(user) {
        try {
            const payload = {
                email: user.email,
                sub: user.id,
                role: "USER"
            };
            return this.jwtService.sign(payload);
        }
        catch (err) {
            throw new exceptions_1.InternalServerErrorException(err.message);
        }
    }
    async generateTokenAdmin(user) {
        try {
            const payload = {
                email: user.email,
                sub: user.id,
                role: "ADMIN"
            };
            return this.jwtService.sign(payload);
        }
        catch (err) {
            throw new exceptions_1.InternalServerErrorException(err.message);
        }
    }
    async validateUser(loginDto) {
        const user = await this.userService.getByEmail(loginDto.email);
        const passwordEquals = await bcrypt.compare(loginDto.password, user.password);
        if (user && passwordEquals) {
            return user;
        }
        throw new exceptions_1.UnauthorizedException("Email yoki parol hato");
    }
    async validateAdmin(loginDto) {
        const admin = await this.adminService.getByEmail(loginDto.email);
        if (!admin) {
            throw new common_1.NotFoundException("Bunday Admin TOpilmadi!");
        }
        const passwordEquels = await bcrypt.compare(loginDto.password, admin.password);
        if (admin && passwordEquels) {
            return admin;
        }
        throw new exceptions_1.UnauthorizedException("Email Yoki Parol Hato!");
    }
    async registerAdmin(createAdminDto) {
        try {
            const candidate = await this.adminService.getByEmail(createAdminDto.email);
            const condition = await this.adminService.getByPhone(createAdminDto.phone_number);
            if (condition) {
                throw new exceptions_1.BadRequestException(`${createAdminDto.phone_number} nomerida uje admin bor! Iltimos login qiling!`);
            }
            if (candidate) {
                console.log(candidate);
                throw new exceptions_1.BadRequestException(`${createAdminDto.email} emailida uje admin bor! Iltimos login qiling!`);
            }
            const hashPassword = await bcrypt.hash(createAdminDto.password, 7);
            const admin = await this.adminService.createAdmin(Object.assign(Object.assign({}, createAdminDto), { password: hashPassword }));
            const token = await this.generateTokenAdmin(admin);
            return {
                token,
                id: admin.id
            };
        }
        catch (err) {
            throw new exceptions_1.InternalServerErrorException(err.message);
        }
    }
    async verifyAdmin(id) {
        try {
            const adminExists = await this.adminService.findOne(id);
            if (!adminExists) {
                throw new common_1.NotFoundException("Bunday Admin yo'q!");
            }
            if (adminExists.is_verified) {
                throw new exceptions_1.BadRequestException("Bu admin uje verifikatsiyadan o'tgan!");
            }
            await this.adminService.verify(id);
            return {
                status: "OK",
                data: Object.assign(Object.assign({}, adminExists.dataValues), { is_verified: true })
            };
        }
        catch (e) {
            (0, catchError_1.errorHandler)(e);
        }
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [user_service_1.UserService,
        dist_1.JwtService,
        admin_service_1.AdminService])
], AuthService);
//# sourceMappingURL=auth.service.js.map