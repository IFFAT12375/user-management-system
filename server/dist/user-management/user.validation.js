"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_validator_1 = require("express-validator");
const userValidation = {
    createUser: [
        (0, express_validator_1.body)().custom((value) => {
            const allowedFields = ["name", "email", "password"];
            const invalidFields = Object.keys(value || {}).filter((field) => !allowedFields.includes(field));
            if (invalidFields.length > 0) {
                throw new Error("Only name, email, and password can be provided");
            }
            return true;
        }),
        (0, express_validator_1.body)("name")
            .trim()
            .notEmpty()
            .withMessage("Name is required")
            .isLength({ min: 2, max: 50 })
            .withMessage("Name must be between 2 and 50 characters"),
        (0, express_validator_1.body)("email")
            .trim()
            .notEmpty()
            .withMessage("Email is required")
            .isEmail()
            .withMessage("Please provide a valid email"),
        (0, express_validator_1.body)("password")
            .notEmpty()
            .withMessage("Password is required")
            .isLength({ min: 6 })
            .withMessage("Password must be at least 6 characters"),
    ],
    getUserById: [(0, express_validator_1.param)("id").isMongoId().withMessage("Invalid user ID")],
    updateUser: [
        (0, express_validator_1.param)("id").isMongoId().withMessage("Invalid user ID"),
        (0, express_validator_1.body)().custom((value) => {
            if (!value || typeof value !== "object" || Array.isArray(value)) {
                throw new Error("User details are required");
            }
            const allowedFields = ["name", "email"];
            const invalidFields = Object.keys(value).filter((field) => !allowedFields.includes(field));
            if (invalidFields.length > 0) {
                throw new Error("Only name and email can be updated");
            }
            if (Object.keys(value).length === 0) {
                throw new Error("At least one user detail must be provided");
            }
            return true;
        }),
        (0, express_validator_1.body)("name")
            .optional()
            .trim()
            .isLength({ min: 2, max: 50 })
            .withMessage("Name must be between 2 and 50 characters"),
        (0, express_validator_1.body)("email")
            .optional()
            .trim()
            .isEmail()
            .withMessage("Please provide a valid email"),
    ],
    deleteUser: [(0, express_validator_1.param)("id").isMongoId().withMessage("Invalid user ID")],
};
exports.default = userValidation;
