"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const sequelize_1 = require("@nestjs/sequelize");
const address_module_1 = require("./address/address.module");
const admin_module_1 = require("./admin/admin.module");
const auth_module_1 = require("./auth/auth.module");
const branch_module_1 = require("./branch/branch.module");
const card_module_1 = require("./card/card.module");
const deliver_module_1 = require("./deliver/deliver.module");
const files_module_1 = require("./files/files.module");
const food_module_1 = require("./food/food.module");
const order_module_1 = require("./order/order.module");
const restaurant_module_1 = require("./restaurant/restaurant.module");
const user_module_1 = require("./user/user.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                envFilePath: '.env',
            }),
            sequelize_1.SequelizeModule.forRoot({
                host: process.env.DB_HOST,
                port: Number(process.env.DB_PORT),
                username: process.env.DB_USER,
                password: process.env.DB_PASSWORD,
                database: process.env.DB_NAME,
                models: [__dirname + 'dist/**/*.entity{.ts, .js}'],
                autoLoadModels: true,
                logging: true,
            }),
            admin_module_1.AdminModule,
            auth_module_1.AuthModule,
            branch_module_1.BranchModule,
            files_module_1.FilesModule,
            restaurant_module_1.RestaurantModule,
            user_module_1.UserModule,
            food_module_1.FoodModule,
            deliver_module_1.DeliverModule,
            address_module_1.AddressModule,
            card_module_1.CardModule,
            order_module_1.OrderModule,
        ],
        controllers: [],
        providers: [],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map