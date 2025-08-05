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
exports.RestaurantController = void 0;
const common_1 = require("@nestjs/common");
const restaurant_service_1 = require("./restaurant.service");
const create_restaurant_dto_1 = require("./dto/create-restaurant.dto");
const update_restaurant_dto_1 = require("./dto/update-restaurant.dto");
const platform_express_1 = require("@nestjs/platform-express");
const use_guards_decorator_1 = require("@nestjs/common/decorators/core/use-guards.decorator");
const admin_guard_1 = require("../auth/admin.guard");
const swagger_1 = require("@nestjs/swagger");
let RestaurantController = class RestaurantController {
    constructor(restaurantService) {
        this.restaurantService = restaurantService;
    }
    create(createRestaurantDto, photo) {
        return this.restaurantService.create(createRestaurantDto, photo);
    }
    findAll() {
        return this.restaurantService.findAll();
    }
    findOne(id) {
        return this.restaurantService.findOne(+id);
    }
    update(id, updateRestaurantDto, photo) {
        return this.restaurantService.update(+id, updateRestaurantDto, photo);
    }
    remove(id) {
        return this.restaurantService.remove(+id);
    }
};
exports.RestaurantController = RestaurantController;
__decorate([
    (0, swagger_1.ApiOperation)({ summary: "Restoran yaratish" }),
    (0, common_1.Post)(),
    (0, use_guards_decorator_1.UseGuards)(admin_guard_1.adminGuard),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)("photo")),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.UploadedFile)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_restaurant_dto_1.CreateRestaurantDto, Object]),
    __metadata("design:returntype", void 0)
], RestaurantController.prototype, "create", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: "Restoranlarni chiqarish" }),
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], RestaurantController.prototype, "findAll", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: "Restoranni id boyicha olish" }),
    (0, common_1.Get)(":id"),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], RestaurantController.prototype, "findOne", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: "Restoranni id boyicha path qilish" }),
    (0, common_1.Patch)(":id"),
    (0, use_guards_decorator_1.UseGuards)(admin_guard_1.adminGuard),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)("photo")),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.UploadedFile)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_restaurant_dto_1.UpdateRestaurantDto, String]),
    __metadata("design:returntype", void 0)
], RestaurantController.prototype, "update", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: "restoranni delete qilish" }),
    (0, common_1.Delete)(":id"),
    (0, use_guards_decorator_1.UseGuards)(admin_guard_1.adminGuard),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], RestaurantController.prototype, "remove", null);
exports.RestaurantController = RestaurantController = __decorate([
    (0, swagger_1.ApiTags)("Restaurant"),
    (0, common_1.Controller)("restaurant"),
    __metadata("design:paramtypes", [restaurant_service_1.RestaurantService])
], RestaurantController);
//# sourceMappingURL=restaurant.controller.js.map