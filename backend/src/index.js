import express from "express";
const app = express();
import dotenv from "dotenv";
dotenv.config();
import cors from "cors";
import { connectDB } from "../db.js";

//
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// import routes
import { router } from "./Routes/signupRoute.js";
import { loginRoute } from "./Routes/LoginRoute.js";

//connect MOnGODB
connectDB();
//routes
app.use("/api/signup", router);
app.use("/api/login", loginRoute);

const port = 5000;
app.listen(port, () => {
  console.log(` Server running on http://localhost:${port}`);
});
