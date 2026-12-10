"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const user_controller_1 = require("./user.controller");
const user_validation_1 = __importDefault(require("./user.validation"));
const validate_1 = __importDefault(require("../middleware/validate"));
const authenticate_1 = __importDefault(require("../middleware/authenticate"));
const authorizeAdmin_1 = __importDefault(require("../middleware/authorizeAdmin"));
const router = express_1.default.Router();
router.post("/", authenticate_1.default, authorizeAdmin_1.default, (0, validate_1.default)(user_validation_1.default.createUser), user_controller_1.createUser);
router.get("/", authenticate_1.default, user_controller_1.getUsers);
router.get("/:id", authenticate_1.default, (0, validate_1.default)(user_validation_1.default.getUserById), user_controller_1.getUserById);
router.patch("/:id", authenticate_1.default, authorizeAdmin_1.default, (0, validate_1.default)(user_validation_1.default.updateUser), user_controller_1.updateUser);
router.delete("/:id", authenticate_1.default, authorizeAdmin_1.default, (0, validate_1.default)(user_validation_1.default.deleteUser), user_controller_1.deleteUser);
exports.default = router;
