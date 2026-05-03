import express from "express";
import { ContactFormController } from "../Controllers/ContactFormController.js";

const ContactFormRoute = express.Router();

ContactFormRoute.post("/submit", ContactFormController);

export { ContactFormRoute };
