import express from "express";
const app = express();
import dotenv from "dotenv";
dotenv.config();
import cors from "cors";
import { connectDB } from "../db.js";

//
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// import routes
import { router } from "./Routes/signupRoute.js";

//connect MOnGODB


//routes
app.use("/api/signup/", router);



const port = 5000;
app.listen(port, () => {
  console.log(` Server running on http://localhost:${port}`);
});


