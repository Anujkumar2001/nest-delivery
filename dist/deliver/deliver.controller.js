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
exports.DeliverController = void 0;
const common_1 = require("@nestjs/common");
const deliver_service_1 = require("./deliver.service");
const create_deliver_dto_1 = require("./dto/create-deliver.dto");
const update_deliver_dto_1 = require("./dto/update-deliver.dto");
const admin_guard_1 = require("../auth/admin.guard");
const swagger_1 = require("@nestjs/swagger");
let DeliverController = class DeliverController {
    constructor(deliverService) {
        this.deliverService = deliverService;
    }
    create(createDeliverDto) {
        return this.deliverService.create(createDeliverDto);
    }
    findAll() {
        return this.deliverService.findAll();
    }
    findOne(id) {
        return this.deliverService.findOne(+id);
    }
    update(id, updateDeliverDto) {
        return this.deliverService.update(+id, updateDeliverDto);
    }
    remove(id) {
        return this.deliverService.remove(+id);
    }
};
exports.DeliverController = DeliverController;
__decorate([
    (0, swagger_1.ApiOperation)({ summary: "Deliver qoshish" }),
    (0, common_1.Post)(),
    (0, common_1.UseGuards)(admin_guard_1.adminGuard),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_deliver_dto_1.CreateDeliverDto]),
    __metadata("design:returntype", void 0)
], DeliverController.prototype, "create", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: "Deliverlarni chiqarish" }),
    (0, common_1.Get)(),
    (0, common_1.UseGuards)(admin_guard_1.adminGuard),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], DeliverController.prototype, "findAll", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: "Deliverni id boyicha olish" }),
    (0, common_1.Get)(":id"),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], DeliverController.prototype, "findOne", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: "Deliverni id boyicha ozgartirish" }),
    (0, common_1.Patch)(":id"),
    (0, common_1.UseGuards)(admin_guard_1.adminGuard),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_deliver_dto_1.UpdateDeliverDto]),
    __metadata("design:returntype", void 0)
], DeliverController.prototype, "update", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: "Deliverni id boyicha ochirish " }),
    (0, common_1.Delete)(":id"),
    (0, common_1.UseGuards)(admin_guard_1.adminGuard),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], DeliverController.prototype, "remove", null);
exports.DeliverController = DeliverController = __decorate([
    (0, swagger_1.ApiTags)("Deliver"),
    (0, common_1.Controller)("deliver"),
    __metadata("design:paramtypes", [deliver_service_1.DeliverService])
], DeliverController);
//# sourceMappingURL=deliver.controller.js.map