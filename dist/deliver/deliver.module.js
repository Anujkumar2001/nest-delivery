"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeliverModule = void 0;
const common_1 = require("@nestjs/common");
const deliver_service_1 = require("./deliver.service");
const deliver_controller_1 = require("./deliver.controller");
const sequelize_1 = require("@nestjs/sequelize");
const deliver_entity_1 = require("./entities/deliver.entity");
const auth_module_1 = require("../auth/auth.module");
const admin_module_1 = require("../admin/admin.module");
let DeliverModule = class DeliverModule {
};
exports.DeliverModule = DeliverModule;
exports.DeliverModule = DeliverModule = __decorate([
    (0, common_1.Module)({
        imports: [sequelize_1.SequelizeModule.forFeature([deliver_entity_1.Deliver]), auth_module_1.AuthModule, admin_module_1.AdminModule],
        controllers: [deliver_controller_1.DeliverController],
        providers: [deliver_service_1.DeliverService]
    })
], DeliverModule);
//# sourceMappingURL=deliver.module.js.map