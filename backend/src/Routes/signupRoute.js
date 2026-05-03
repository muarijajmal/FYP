import express from "express";
import {
  createUser,
  deleteUser,
  getAllUsers,
  loginUser,
  updateUser,
} from "../Controllers/SignupController.js";

const userRoutes = express.Router();

userRoutes.post("/signup", createUser);
userRoutes.post("/login", loginUser);
userRoutes.get("/users", getAllUsers);
userRoutes.put("/upadte", updateUser);
userRoutes.delete("/delete", deleteUser);

export { userRoutes };
