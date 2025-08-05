"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = void 0;
const common_1 = require("@nestjs/common");
const errorHandler = (e) => {
    console.log(e);
    throw new common_1.InternalServerErrorException(e.message);
};
exports.errorHandler = errorHandler;
//# sourceMappingURL=catchError.js.map