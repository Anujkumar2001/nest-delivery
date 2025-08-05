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
Object.defineProperty(exports, "__esModule", { value: true });
exports.Restaurant = void 0;
const sequelize_typescript_1 = require("sequelize-typescript");
const branch_entity_1 = require("../../branch/entities/branch.entity");
let Restaurant = class Restaurant extends sequelize_typescript_1.Model {
};
exports.Restaurant = Restaurant;
__decorate([
    (0, sequelize_typescript_1.Column)({
        unique: true,
        primaryKey: true,
        autoIncrement: true,
        type: sequelize_typescript_1.DataType.BIGINT,
    }),
    __metadata("design:type", Number)
], Restaurant.prototype, "id", void 0);
__decorate([
    (0, sequelize_typescript_1.Column)({
        type: sequelize_typescript_1.DataType.STRING,
        allowNull: false,
    }),
    __metadata("design:type", String)
], Restaurant.prototype, "name", void 0);
__decorate([
    (0, sequelize_typescript_1.Column)({
        allowNull: true,
    }),
    __metadata("design:type", String)
], Restaurant.prototype, "description", void 0);
__decorate([
    (0, sequelize_typescript_1.Column)({
        type: sequelize_typescript_1.DataType.STRING,
        allowNull: false,
    }),
    __metadata("design:type", String)
], Restaurant.prototype, "contact_num", void 0);
__decorate([
    (0, sequelize_typescript_1.Column)({ type: sequelize_typescript_1.DataType.TIME }),
    __metadata("design:type", String)
], Restaurant.prototype, "open_time", void 0);
__decorate([
    (0, sequelize_typescript_1.Column)({ type: sequelize_typescript_1.DataType.TIME }),
    __metadata("design:type", String)
], Restaurant.prototype, "close_time", void 0);
__decorate([
    (0, sequelize_typescript_1.Column)({ type: sequelize_typescript_1.DataType.STRING, allowNull: false }),
    __metadata("design:type", String)
], Restaurant.prototype, "photo", void 0);
__decorate([
    (0, sequelize_typescript_1.HasMany)(() => branch_entity_1.Branch),
    __metadata("design:type", Array)
], Restaurant.prototype, "branches", void 0);
exports.Restaurant = Restaurant = __decorate([
    (0, sequelize_typescript_1.Table)({ tableName: "restaurants", timestamps: true })
], Restaurant);
//# sourceMappingURL=restaurant.entity.js.map