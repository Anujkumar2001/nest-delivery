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
exports.DeliverService = void 0;
const common_1 = require("@nestjs/common");
const sequelize_1 = require("@nestjs/sequelize");
const deliver_entity_1 = require("./entities/deliver.entity");
const catchError_1 = require("../catchError");
let DeliverService = class DeliverService {
    constructor(driverRepo) {
        this.driverRepo = driverRepo;
    }
    async create(createDeliverDto) {
        try {
            const check = await this.driverRepo.findOne({
                where: { user_id: createDeliverDto.user_id },
            });
            if (check) {
                throw new common_1.BadRequestException("Bunday Deliver bor!");
            }
            return await this.driverRepo.create(createDeliverDto, {
                include: {
                    all: true,
                },
            });
        }
        catch (e) {
            (0, catchError_1.errorHandler)(e);
        }
    }
    async findAll() {
        try {
            return await this.driverRepo.findAll({ include: { all: true } });
        }
        catch (e) {
            (0, catchError_1.errorHandler)(e);
        }
    }
    async findOne(id) {
        try {
            return await this.driverRepo.findByPk(id);
        }
        catch (e) {
            (0, catchError_1.errorHandler)(e);
        }
    }
    async update(id, updateDeliverDto) {
        try {
            return await this.driverRepo.update(updateDeliverDto, { where: { id } });
        }
        catch (e) {
            (0, catchError_1.errorHandler)(e);
        }
    }
    async remove(id) {
        try {
            return await this.driverRepo.destroy({ where: { id } });
        }
        catch (e) {
            (0, catchError_1.errorHandler)(e);
        }
    }
};
exports.DeliverService = DeliverService;
exports.DeliverService = DeliverService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, sequelize_1.InjectModel)(deliver_entity_1.Deliver)),
    __metadata("design:paramtypes", [Object])
], DeliverService);
//# sourceMappingURL=deliver.service.js.map