import express from "express";
import {
  changePassword,
  createUser,
  deleteUser,
  getAllUsers,
  loginUser,
  updateUser,
  verifyToken,
} from "../Controllers/SignupController.js";
import { authMiddleware } from "../Middleware/auth.js";

const userRoutes = express.Router();

userRoutes.post("/signup", createUser);
userRoutes.post("/login", loginUser);
userRoutes.get("/users", authMiddleware, getAllUsers);
userRoutes.put("/upadte", authMiddleware, updateUser);
userRoutes.delete("/delete", authMiddleware, deleteUser);
userRoutes.get("/verify", authMiddleware, verifyToken);
userRoutes.put("/change-password", authMiddleware, changePassword);

export { userRoutes };
