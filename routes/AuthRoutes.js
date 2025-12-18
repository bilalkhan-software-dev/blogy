import AurhController from "../controllers/AuthController.js";
import { Router } from "express";
import { authorize } from "../middleware/Auth.js";

const AuthRoutes = Router();
AuthRoutes.post("/login", AurhController.login);
AuthRoutes.post("/register", AurhController.register);
export default AuthRoutes;
