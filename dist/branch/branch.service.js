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
exports.BranchService = void 0;
const common_1 = require("@nestjs/common");
const sequelize_1 = require("@nestjs/sequelize");
const catchError_1 = require("../catchError");
const branch_entity_1 = require("./entities/branch.entity");
let BranchService = class BranchService {
    constructor(branchRepo) {
        this.branchRepo = branchRepo;
    }
    async create(createBranchDto) {
        try {
            return await this.branchRepo.create(createBranchDto, {
                include: { all: true },
            });
        }
        catch (e) {
            (0, catchError_1.errorHandler)(e);
        }
    }
    async findAll() {
        try {
            return await this.branchRepo.findAll({ include: { all: true } });
        }
        catch (e) {
            (0, catchError_1.errorHandler)(e);
        }
    }
    async findOne(id) {
        try {
            return await this.branchRepo.findOne({
                where: { id },
                include: { all: true },
            });
        }
        catch (e) {
            (0, catchError_1.errorHandler)(e);
        }
    }
    async update(id, updateBranchDto) {
        try {
            await this.branchRepo.update(Object.assign({}, updateBranchDto), { where: { id } });
            return await this.findOne(id);
        }
        catch (e) {
            (0, catchError_1.errorHandler)(e);
        }
    }
    async remove(id) {
        try {
            return await this.branchRepo.destroy({ where: { id } });
        }
        catch (e) {
            (0, catchError_1.errorHandler)(e);
        }
    }
};
exports.BranchService = BranchService;
exports.BranchService = BranchService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, sequelize_1.InjectModel)(branch_entity_1.Branch)),
    __metadata("design:paramtypes", [Object])
], BranchService);
//# sourceMappingURL=branch.service.js.map