import express from "express";
import { LoginController } from "../Controllers/LoginController.js";

const loginRoute = express.Router();

loginRoute.post("/login", LoginController);

export { loginRoute };
