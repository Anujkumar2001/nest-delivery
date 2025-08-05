"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const PORT = process.env.PORT || 7778;
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    const config = new swagger_1.DocumentBuilder()
        .setTitle("NestJs Delivery.uz")
        .setDescription("REST API and AUTH")
        .setVersion("1.0.0")
        .addTag("NodeJs,NestJs,Postgres,sequelize")
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, config);
    swagger_1.SwaggerModule.setup("api/docs", app, document);
    app.setGlobalPrefix("api");
    app.useGlobalPipes(new common_1.ValidationPipe());
    await app.listen(PORT, () => {
        console.log(`Server run on ${PORT}-port`);
    });
}
bootstrap();
//# sourceMappingURL=main.js.map