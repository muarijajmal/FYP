// backend/controllers/signupControllers.js

// Import the Signup model
import { Signup } from "../models/SignupSchema.js";

const SignupController = async (req, res) => {
  try {
    const { fullName, email, password, storeName, role, skills } = req.body;
    console.log(req.body);

    // Check if user already exists
    const existingUser = await Signup.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists with this email",
      });
    }

    const savedUser = await Signup.create({
      fullName,
      email,
      password,
      storeName,
      role,

      skills,
    });

    // Send success response
    res.status(201).json({
      success: true,
      message: "User created successfully",
    });
  } catch (error) {
    // Send error response
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};
export { SignupController };

// Create new user
// const newUser = new Signup(userData);

// Save to database
// const savedUser = await newUser.save();

// Extract user data from request body
// const userData = req.body;
// console.log(req.body);
