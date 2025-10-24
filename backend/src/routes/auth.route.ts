import { Router } from "express";
import {
  loginController,
  registerController,
  logoutController,
  refreshTokenController,
} from "../controllers/auth.controller";

const authRoutes = Router();

authRoutes.post("/register", registerController);
authRoutes.post("/login", loginController);
authRoutes.post("/logout", logoutController);
authRoutes.post("/refresh-token", refreshTokenController);

export default authRoutes;
