import express from "express";
const app = express();
import dotenv from "dotenv";
dotenv.config();
import cors from "cors";
import { connectDB } from "../src/Config/db.js";

const uploadsPath = "C:/Users/o/OneDrive/Desktop/FYP/backend/uploads";
//
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(uploadsPath));

// import routes
import { userRoutes } from "./Routes/signupRoute.js";
import { CandidateFormRouter } from "./Routes/CandidateFormRoute.js";
import { JobPostRoute } from "./Routes/JobPostingRoute.js";
import { EmployeeJobApplicationRoute } from "./Routes/EmployeeJobApplicationRoute.js";
import { FumigationBookingRoute } from "./Routes/FumigationBookingRoute.js";
import { ContactFormRoute } from "./Routes/ContactFormRoute.js";
import { CVRoutes } from "./Routes/CVRoutes.js";
import { InterviewTrainingRoutes } from "./Routes/InterviewRoute.js";
import { BlogRoutes } from "./Routes/BlogRoute.js";
import { cleaningBookingRoutes } from "./Routes/CleaningBookingRoute.js";
import { maidBookingRoutes } from "./Routes/MaidBookingRoute.js";
import { ClientRoutes } from "./Routes/ClientRoute.js";
import { EmployeeRoutes } from "./Routes/EmployeeRoute.js";
import { ChatRoutes } from "./Routes/ChatRoute.js";
import { fileURLToPath } from "url";
import path from "path";
import { AdminRoutes } from "./Routes/AdminRoute.js";

//connect MOnGODB
connectDB();

//routes
app.use("/api", userRoutes);
app.use("/api/contactform", ContactFormRoute);
app.use("/api/candidateform", CandidateFormRouter);
app.use("/api/jobpost", JobPostRoute);
app.use("/api/jobapplication", EmployeeJobApplicationRoute);
app.use("/api/fumigationbooking", FumigationBookingRoute);
app.use("/api/cv", CVRoutes);
app.use("/api/training", InterviewTrainingRoutes);
app.use("/api/blogs", BlogRoutes);
app.use("/api/cleaningbooking", cleaningBookingRoutes);
app.use("/api/maidbooking", maidBookingRoutes);
app.use("/api/client", ClientRoutes);
app.use("/api/employee", EmployeeRoutes);
app.use("/api/chat", ChatRoutes);
app.use("/api/admin", AdminRoutes);

const port = 5000;
app.listen(port, () => {
  console.log(` Server running on http://localhost:${port}`);
});
