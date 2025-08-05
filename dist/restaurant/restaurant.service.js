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
exports.RestaurantService = void 0;
const common_1 = require("@nestjs/common");
const restaurant_entity_1 = require("./entities/restaurant.entity");
const files_service_1 = require("../files/files.service");
const sequelize_1 = require("@nestjs/sequelize");
const catchError_1 = require("../catchError");
let RestaurantService = class RestaurantService {
    constructor(restaurantRepository, fileService) {
        this.restaurantRepository = restaurantRepository;
        this.fileService = fileService;
    }
    async create(createRestaurantDto, photo) {
        try {
            createRestaurantDto.photo = await this.fileService.createFile(photo);
            return await this.restaurantRepository.create(createRestaurantDto, {
                include: { all: true },
            });
        }
        catch (e) {
            (0, catchError_1.errorHandler)(e);
        }
    }
    async findAll() {
        try {
            return await this.restaurantRepository.findAll({
                include: { all: true },
            });
        }
        catch (e) {
            (0, catchError_1.errorHandler)(e);
        }
    }
    async findOne(id) {
        try {
            return await this.restaurantRepository.findOne({
                where: {
                    id,
                },
                include: { all: true },
            });
        }
        catch (e) {
            (0, catchError_1.errorHandler)(e);
        }
    }
    async update(id, updateRestaurantDto, photo) {
        try {
            if (photo) {
                let oldLink = await this.findOne(id);
                oldLink = oldLink.photo;
                updateRestaurantDto.photo = await this.fileService.createFile(photo);
                if (oldLink.length === 40) {
                    await this.fileService.deleteFile(oldLink);
                }
                await this.restaurantRepository.update(updateRestaurantDto, {
                    where: { id },
                });
                return await this.findOne(id);
            }
            console.log(updateRestaurantDto);
            await this.restaurantRepository.update(Object.assign({}, updateRestaurantDto), { where: { id } });
            return await this.findOne(id);
        }
        catch (e) {
            throw new common_1.InternalServerErrorException(e.message);
        }
    }
    async remove(id) {
        try {
            return await this.restaurantRepository.destroy({ where: { id } });
        }
        catch (e) {
            console.log(e);
            throw new common_1.InternalServerErrorException(e.message);
        }
    }
};
exports.RestaurantService = RestaurantService;
exports.RestaurantService = RestaurantService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, sequelize_1.InjectModel)(restaurant_entity_1.Restaurant)),
    __metadata("design:paramtypes", [Object, files_service_1.FilesService])
], RestaurantService);
//# sourceMappingURL=restaurant.service.js.map