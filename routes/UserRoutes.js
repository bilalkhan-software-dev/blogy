import UserController from "../controllers/UserController.js";
import { Router } from "express";
import { authenticate, authorize } from "../middleware/Auth.js";

const UserRoutes = Router();

UserRoutes.get(
  "/",
  authenticate,
  authorize("ADMIN"),
  UserController.getAllUsers
);
UserRoutes.get("/me",authenticate, UserController.getCurrentUser);
UserRoutes.get("/:id",authenticate ,UserController.getUserById);
export default UserRoutes;
