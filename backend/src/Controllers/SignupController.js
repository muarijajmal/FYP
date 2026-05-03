// Import the Signup model
import { Signup } from "../models/SignupSchema.js";
const createUser = async (req, res) => {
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

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await Signup.findOne({ email });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found",
      });
    }

    if (user.password !== password) {
      return res.status(401).json({
        success: false,
        message: "password not found",
      });

      res.status(200).json({
        success: true,
        message: "Login successful",
        data: {
          id: user._id,
          fullName: user.fullName,
          email: user.email,
          role: user.role,
          storeName: user.storeName || null,
          skills: user.skills || null,
        },
      });
    }
  } catch (error) {
    console.error("login error :", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

const getAllUsers = async (req, res) => {
  try {
    const savedUser = await Signup.find().select("-password");

    res.status(200).json({
      success: true,
      data: savedUser,
    });
  } catch (error) {
    console.log("error by getting user by id", error);
  }
};

const updateUser = async (req, res) => {
  try {
    const { fullName, email, password, storeName, skills, role } = req.body;

    const updateData = {};

    if (fullName) updateData.fullName = fullName;
    if (email) updateData.email = email;
    if (password) updateData.password = password;
    if (storeName !== undefined) updateData.storeName = storeName;
    if (role) updateData.role = role;
    if (skills !== undefined) updateData.skills = skills;

    const updateUser = await Signup.findByIdAndUpdate({ id, updateData });

    res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: updatedUser,
    });
  } catch (error) {
    console.error("Update user error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

const deleteUser = async (req, res) => {
  try {
    const { email, role } = req.body;

    if (role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Access denied. Admin only.",
      });
    }

    const user = await Signup.findOne({
      email,
    });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    await Signup.findByIdAndDelete(user._id);
    res.status(200).json({
      success: true,
      message: "Account deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export { createUser, loginUser, getAllUsers, updateUser, deleteUser };
