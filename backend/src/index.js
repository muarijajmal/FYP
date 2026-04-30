import express from "express";
const app = express();
import dotenv from "dotenv";
dotenv.config();
import cors from "cors";
import { connectDB } from "../src/Config/db.js";

//
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// import routes
import { router } from "./Routes/signupRoute.js";
import { loginRoute } from "./Routes/LoginRoute.js";
import { CandidateFormRouter } from "./Routes/CandidateFormRoute.js";
import { JobPostRoute } from "./Routes/JobPostingRoute.js";
import { EmployeeJobApplicationRoute } from "./Routes/EmployeeJobApplicationRoute.js";
import { FumigationBookingRoute } from "./Routes/FumigationBookingRoute.js";

//connect MOnGODB
connectDB();
//routes
app.use("/api/signup", router);
app.use("/api/login", loginRoute);
app.use("/api/candidateform", CandidateFormRouter);
app.use("/api/jobpost", JobPostRoute);
app.use("/api/jobapplication", EmployeeJobApplicationRoute);
app.use("/api/fumigationbooking" , FumigationBookingRoute)

const port = 5000;
app.listen(port, () => {
  console.log(` Server running on http://localhost:${port}`);
});
