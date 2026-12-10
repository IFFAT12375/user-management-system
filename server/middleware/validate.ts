import {
  validationResult,
  type ValidationChain,
} from "express-validator";
import type { RequestHandler } from "express";

const validate = (validations: ValidationChain[]): RequestHandler[] => {
  return [
    ...validations,

    ((req, res, next) => {
      const errors = validationResult(req);

      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: "Validation failed",
          errors: errors.array(),
        });
      }

      next();
    }) as RequestHandler,
  ];
};

export default validate;