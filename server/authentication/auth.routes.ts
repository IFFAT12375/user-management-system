import express from "express";
import { register, login, refresh, logout, getMe } from "./auth.controller";
import authValidation from "./auth.validation";
import validate from "../middleware/validate";
import authenticate from "../middleware/authenticate";

const router = express.Router();

router.post("/register", validate(authValidation.register), register);

router.post("/login", validate(authValidation.login), login);

router.post("/refresh", refresh);

router.post("/logout", logout);

router.get("/me", authenticate, getMe);

export default router;
