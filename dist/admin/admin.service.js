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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminService = void 0;
const common_1 = require("@nestjs/common");
const sequelize_1 = require("@nestjs/sequelize");
const catchError_1 = require("../catchError");
const admin_entity_1 = require("./entities/admin.entity");
let AdminService = class AdminService {
    constructor(adminRepository) {
        this.adminRepository = adminRepository;
    }
    async createAdmin(createAdminDto) {
        try {
            return await this.adminRepository.create(createAdminDto);
        }
        catch (e) {
            (0, catchError_1.errorHandler)(e);
        }
    }
    async findAll() {
        try {
            return await this.adminRepository.findAll();
        }
        catch (e) {
            (0, catchError_1.errorHandler)(e);
        }
    }
    async findOne(id) {
        try {
            return await this.adminRepository.findByPk(id);
        }
        catch (e) {
            (0, catchError_1.errorHandler)(e);
        }
    }
    async update(id, updateAdminDto) {
        try {
            await this.adminRepository.update(Object.assign({}, updateAdminDto), { where: { id } });
            return await this.findOne(id);
        }
        catch (e) {
            (0, catchError_1.errorHandler)(e);
        }
    }
    async delete(id) {
        try {
            return await this.adminRepository.destroy({ where: { id } });
        }
        catch (e) {
            (0, catchError_1.errorHandler)(e);
        }
    }
    async getByEmail(email) {
        try {
            return this.adminRepository.findOne({ where: { email } });
        }
        catch (e) {
            (0, catchError_1.errorHandler)(e);
        }
    }
    async verify(id) {
        try {
            await this.adminRepository.update({
                is_verified: true,
            }, { where: { id } });
        }
        catch (e) {
            (0, catchError_1.errorHandler)(e);
        }
    }
    async creator() {
        try {
            await this.adminRepository.update({ is_verified: true, is_creator: true }, { where: { email: "abdusalomovdev@gmail.com" } });
        }
        catch (e) {
            (0, catchError_1.errorHandler)(e);
        }
    }
    async getByPhone(phone_number) {
        try {
            const candidate = await this.adminRepository.findOne({
                where: { phone_number },
            });
            return candidate;
        }
        catch (e) {
            (0, catchError_1.errorHandler)(e);
        }
    }
};
exports.AdminService = AdminService;
exports.AdminService = AdminService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, sequelize_1.InjectModel)(admin_entity_1.Admin)),
    __metadata("design:paramtypes", [Object])
], AdminService);
//# sourceMappingURL=admin.service.js.map