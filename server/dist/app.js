"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const swagger_ui_express_1 = __importDefault(require("swagger-ui-express"));
const httpLogger_1 = __importDefault(require("./utils/httpLogger"));
const auth_routes_1 = __importDefault(require("./authentication/auth.routes"));
const user_route_1 = __importDefault(require("./user-management/user.route"));
const openapi_1 = __importDefault(require("./docs/openapi"));
const app = (0, express_1.default)();
app.use((0, cors_1.default)({
    origin: "http://localhost:5173",
    credentials: true,
}));
app.use(express_1.default.json());
app.use((0, cookie_parser_1.default)());
app.use(httpLogger_1.default);
app.get("/api-docs.json", (_req, res) => {
    res.json(openapi_1.default);
});
app.use("/api-docs", swagger_ui_express_1.default.serve, swagger_ui_express_1.default.setup(openapi_1.default, {
    explorer: true,
    swaggerOptions: {
        persistAuthorization: false,
        tryItOutEnabled: true,
    },
}));
app.use("/api/auth", auth_routes_1.default);
app.use("/api/users", user_route_1.default);
exports.default = app;
