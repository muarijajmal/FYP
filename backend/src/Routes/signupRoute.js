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
import multer from "multer";
import path from "path";

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "C:/Users/o/OneDrive/Desktop/FYP/backend/uploads");
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 },
});

const userRoutes = express.Router();

userRoutes.post(
  "/signup",
  upload.fields([
    { name: "photo", maxCount: 1 },
    { name: "cnicPhotoFront", maxCount: 1 },
    { name: "resume", maxCount: 1 },
  ]),
  createUser,
);
userRoutes.post("/login", loginUser);
userRoutes.get("/users", authMiddleware, getAllUsers);
userRoutes.put("/update", authMiddleware, updateUser);
userRoutes.delete("/delete", authMiddleware, deleteUser);
userRoutes.get("/verify", authMiddleware, verifyToken);
userRoutes.put("/change-password", authMiddleware, changePassword);

export { userRoutes };
