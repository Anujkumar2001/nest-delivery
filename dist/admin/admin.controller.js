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
exports.AdminController = void 0;
const common_1 = require("@nestjs/common");
const admin_self_guard_1 = require("../auth/admin.self.guard");
const creator_guard_1 = require("../auth/creator.guard");
const admin_service_1 = require("./admin.service");
const updateAdmin_dto_1 = require("./dto/updateAdmin.dto");
const swagger_1 = require("@nestjs/swagger");
let AdminController = class AdminController {
    constructor(adminService) {
        this.adminService = adminService;
    }
    async getAll() {
        return await this.adminService.findAll();
    }
    async getOne(id) {
        return await this.adminService.findOne(+id);
    }
    async update(updateAdminDto, id) {
        return await this.adminService.update(+id, updateAdminDto);
    }
    async deleteAdmin(id) {
        return await this.adminService.delete(+id);
    }
};
exports.AdminController = AdminController;
__decorate([
    (0, swagger_1.ApiOperation)({ summary: "Adminlarni GET qilish" }),
    (0, common_1.Get)(),
    (0, common_1.UseGuards)(creator_guard_1.creatorGuard),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AdminController.prototype, "getAll", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: "Adminni GET qilish" }),
    (0, common_1.Get)("/:id"),
    (0, common_1.UseGuards)(admin_self_guard_1.adminSelfGuard),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AdminController.prototype, "getOne", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: "Adminni Ozgartirish " }),
    (0, common_1.Patch)("/:id"),
    (0, common_1.UseGuards)(admin_self_guard_1.adminSelfGuard),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [updateAdmin_dto_1.UpdateAdminDto, Object]),
    __metadata("design:returntype", Promise)
], AdminController.prototype, "update", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: "Adminni Delete qilish" }),
    (0, common_1.Delete)("/:id"),
    (0, common_1.UseGuards)(creator_guard_1.creatorGuard),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AdminController.prototype, "deleteAdmin", null);
exports.AdminController = AdminController = __decorate([
    (0, swagger_1.ApiTags)("Admin"),
    (0, common_1.Controller)("admin"),
    __metadata("design:paramtypes", [admin_service_1.AdminService])
], AdminController);
//# sourceMappingURL=admin.controller.js.map