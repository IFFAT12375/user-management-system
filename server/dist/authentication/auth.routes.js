"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_controller_1 = require("./auth.controller");
const auth_validation_1 = __importDefault(require("./auth.validation"));
const validate_1 = __importDefault(require("../middleware/validate"));
const authenticate_1 = __importDefault(require("../middleware/authenticate"));
const router = express_1.default.Router();
router.post("/register", (0, validate_1.default)(auth_validation_1.default.register), auth_controller_1.register);
router.post("/login", (0, validate_1.default)(auth_validation_1.default.login), auth_controller_1.login);
router.post("/refresh", auth_controller_1.refresh);
router.post("/logout", auth_controller_1.logout);
router.get("/me", authenticate_1.default, auth_controller_1.getMe);
exports.default = router;
