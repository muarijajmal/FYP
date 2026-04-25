import mongoose from "mongoose";


const connectDB = async () => {
  try {
    const MONGODB_URI = process.env.MONGODB_URI;
    if (!MONGODB_URI) throw new Error("MONGODB_URI missing in .env");

    const fullURI = `${MONGODB_URI}`;
    console.log("Connecting to database...");

    await mongoose.connect(fullURI);
    console.log("Database connected!");
  } catch (error) {
    console.error("Connection failed:", error.message);
    throw error; // Important!
  }
};

export { connectDB };
