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
exports.UserService = void 0;
const common_1 = require("@nestjs/common");
const exceptions_1 = require("@nestjs/common/exceptions");
const user_entity_1 = require("./entities/user.entity");
const files_service_1 = require("../files/files.service");
const sequelize_1 = require("@nestjs/sequelize");
let UserService = class UserService {
    constructor(fileService, userRepository) {
        this.fileService = fileService;
        this.userRepository = userRepository;
    }
    async create(createUserDto, profile_image) {
        try {
            createUserDto.profile_image = await this.fileService.createFile(profile_image);
            return await this.userRepository.create(createUserDto);
        }
        catch (err) {
            throw new exceptions_1.BadRequestException(err.message, "ERROR!");
        }
    }
    async findAll() {
        try {
            return await this.userRepository.findAll({ include: { all: true } });
        }
        catch (err) {
            throw new exceptions_1.BadRequestException(err.message, "ERROR!");
        }
    }
    async findOne(id) {
        try {
            return await this.userRepository.findOne({
                where: { id },
                include: { all: true },
            });
        }
        catch (err) {
            throw new exceptions_1.BadRequestException(err.message, "ERROR!");
        }
    }
    async update(id, updateUserDto, profile_image) {
        try {
            let oldLink = await this.findOne(id);
            oldLink = oldLink.profile_image;
            let new_profile_image;
            if (profile_image) {
                new_profile_image = await this.fileService.createFile(profile_image);
                if (oldLink.length === 40) {
                    await this.fileService.deleteFile(oldLink);
                }
            }
            await this.userRepository.update(Object.assign(Object.assign({}, updateUserDto), { profile_image: new_profile_image }), { where: { id } });
            return await this.findOne(id);
        }
        catch (err) {
            console.log(err);
            throw new exceptions_1.InternalServerErrorException(err.message);
        }
    }
    async remove(id) {
        try {
            return await this.userRepository.destroy({ where: { id } });
        }
        catch (err) {
            throw new exceptions_1.BadRequestException(err.message, "ERROR!");
        }
    }
    async getByEmail(email) {
        try {
            return await this.userRepository.findOne({ where: { email } });
        }
        catch (e) {
            console.log(e);
            throw new exceptions_1.InternalServerErrorException(e.message);
        }
    }
};
exports.UserService = UserService;
exports.UserService = UserService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, sequelize_1.InjectModel)(user_entity_1.User)),
    __metadata("design:paramtypes", [files_service_1.FilesService, Object])
], UserService);
//# sourceMappingURL=user.service.js.map