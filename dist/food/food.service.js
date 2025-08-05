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
exports.FoodService = void 0;
const common_1 = require("@nestjs/common");
const sequelize_1 = require("@nestjs/sequelize");
const catchError_1 = require("../catchError");
const files_service_1 = require("../files/files.service");
const food_entity_1 = require("./entities/food.entity");
let FoodService = class FoodService {
    constructor(foodRepo, fileService) {
        this.foodRepo = foodRepo;
        this.fileService = fileService;
    }
    async create(createFoodDto, photo) {
        try {
            createFoodDto.photo = await this.fileService.createFile(photo);
            return await this.foodRepo.create(createFoodDto, {
                include: { all: true }
            });
        }
        catch (e) {
            (0, catchError_1.errorHandler)(e);
        }
    }
    async findAll() {
        try {
            return await this.foodRepo.findAll({ include: { all: true } });
        }
        catch (e) {
            (0, catchError_1.errorHandler)(e);
        }
    }
    async findOne(id) {
        try {
            return await this.foodRepo.findByPk(id, { include: { all: true } });
        }
        catch (e) {
            (0, catchError_1.errorHandler)(e);
        }
    }
    async update(id, updateFoodDto, photo) {
        try {
            if (photo) {
                let oldLink = await this.findOne(id);
                oldLink = oldLink.photo;
                updateFoodDto.photo = await this.fileService.createFile(photo);
                if (oldLink.length === 40) {
                    await this.fileService.deleteFile(oldLink);
                }
                await this.foodRepo.update(updateFoodDto, {
                    where: { id }
                });
                return await this.findOne(id);
            }
            await this.foodRepo.update(updateFoodDto, { where: { id } });
            return await this.findOne(id);
        }
        catch (e) {
            (0, catchError_1.errorHandler)(e);
        }
    }
    async remove(id) {
        try {
            return await this.foodRepo.destroy({ where: { id } });
        }
        catch (e) {
            (0, catchError_1.errorHandler)(e);
        }
    }
};
exports.FoodService = FoodService;
exports.FoodService = FoodService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, sequelize_1.InjectModel)(food_entity_1.Food)),
    __metadata("design:paramtypes", [Object, files_service_1.FilesService])
], FoodService);
//# sourceMappingURL=food.service.js.map