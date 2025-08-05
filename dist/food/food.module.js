"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FoodModule = void 0;
const common_1 = require("@nestjs/common");
const food_service_1 = require("./food.service");
const food_controller_1 = require("./food.controller");
const sequelize_1 = require("@nestjs/sequelize");
const food_entity_1 = require("./entities/food.entity");
const files_module_1 = require("../files/files.module");
const admin_module_1 = require("../admin/admin.module");
const auth_module_1 = require("../auth/auth.module");
let FoodModule = class FoodModule {
};
exports.FoodModule = FoodModule;
exports.FoodModule = FoodModule = __decorate([
    (0, common_1.Module)({
        imports: [
            sequelize_1.SequelizeModule.forFeature([food_entity_1.Food]),
            files_module_1.FilesModule,
            auth_module_1.AuthModule,
            admin_module_1.AdminModule,
        ],
        controllers: [food_controller_1.FoodController],
        providers: [food_service_1.FoodService],
    })
], FoodModule);
//# sourceMappingURL=food.module.js.map