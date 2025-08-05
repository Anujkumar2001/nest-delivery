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
exports.OrderService = void 0;
const common_1 = require("@nestjs/common");
const sequelize_1 = require("@nestjs/sequelize");
const order_entity_1 = require("./entities/order.entity");
const exceptions_1 = require("@nestjs/common/exceptions");
let OrderService = class OrderService {
    constructor(orderRepo) {
        this.orderRepo = orderRepo;
    }
    async create(createOrderDto) {
        try {
            return await this.orderRepo.create(createOrderDto);
        }
        catch (e) {
            console.log(e);
            throw new exceptions_1.BadRequestException(e.message);
        }
    }
    async findAll() {
        try {
            return await this.orderRepo.findAll({ include: { all: true } });
        }
        catch (e) {
            console.log(e);
            throw new exceptions_1.BadRequestException(e.message);
        }
    }
    async findOne(id) {
        try {
            return await this.orderRepo.findByPk(id, { include: { all: true } });
        }
        catch (e) {
            console.log(e);
            throw new exceptions_1.BadRequestException(e.message);
        }
    }
    async update(id, updateOrderDto) {
        try {
            return await this.orderRepo.update(updateOrderDto, { where: { id } });
        }
        catch (e) {
            console.log(e);
            throw new exceptions_1.BadRequestException(e.message);
        }
    }
    async remove(id) {
        try {
            return await this.orderRepo.destroy({ where: { id } });
        }
        catch (e) {
            console.log(e);
            throw new exceptions_1.BadRequestException(e.message);
        }
    }
};
exports.OrderService = OrderService;
exports.OrderService = OrderService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, sequelize_1.InjectModel)(order_entity_1.Order)),
    __metadata("design:paramtypes", [Object])
], OrderService);
//# sourceMappingURL=order.service.js.map