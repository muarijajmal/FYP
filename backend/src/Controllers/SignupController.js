// Import the Signup model
import bcrypt from "bcryptjs";
import { Signup } from "../models/SignupSchema.js";
import jwt from "jsonwebtoken";

const generateToken = (user) => {
  return jwt.sign(
    {
      user: {
        id: user._id,
        role: user.role,
      },
    },
    process.env.JWT_SECRET,
    { expiresIn: "1d" },
  );
};

const createUser = async (req, res) => {
  try {
    console.log("📥 Signup request received");

    const {
      fullName,
      email,
      password,
      storeName,
      role,
      skills,
      storeDescription,
      fatherHusbandName,
      cnic,
      currentAddress,
      permanentAddress,
      phone,
      emphone,
      cnicPhotoFront,
      photo,
      diseases,
    } = req.body;
    console.log(req.body);

    const uploadedPhoto = req.files?.photo?.[0]?.filename || null;
    const uploadedCnicPhoto = req.files?.cnicPhotoFront?.[0]?.filename || null;
    console.log("Email:", email);
    console.log("Role:", role);
    console.log("Files:", {
      photo: uploadedPhoto,
      cnicPhotoFront: uploadedCnicPhoto,
    });

    // Check if user already exists
    const existingUser = await Signup.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists with this email",
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    console.log("password hashed successfully");

    const user = await Signup.create({
      fullName,
      email,
      password: hashedPassword,
      storeName,
      storeDescription,
      role,
      fatherHusbandName,
      cnic,
      currentAddress,
      permanentAddress,
      phone,
      emphone,
      cnicPhotoFront: uploadedCnicPhoto,
      photo: uploadedPhoto,
      diseases,
      skills,
    });

    const token = generateToken(user);
    console.log("Token generated successfully");

    // Send success response
    res.status(201).json({
      success: true,
      message: "User created successfully",
      token,
      user: {
        id: user._id,
        email: user.email,
        fullName: user.fullName,
        role: user.role,
        storeName: user.storeName || null,
        skills: user.skills || null,
        storeDescription: user.storeDescription || null,
        fatherHusbandName: user.fatherHusbandName || null,
        cnic: user.cnic || null,
        currentAddress: user.currentAddress || null,
        permanentAddress: user.permanentAddress || null,
        phone: user.phone || null,
        emphone: user.emphone || null,
        cnicPhotoFront: user.cnicPhotoFront || null,
        photo: user.photo || null,
        diseases: user.diseases || null,
      },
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
    const { email, password, role } = req.body;
    console.log(req.body);

    const user = await Signup.findOne({ email });

    console.log(user);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found",
      });
    }

    // if (user.password !== password) {
    //   return res.status(401).json({
    //     success: false,
    //     message: "password not found",
    //   });
    // }

    const isPasswordMatch = await user.comparePassword(password);
    if (!isPasswordMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid password",
      });
    }

    const token = generateToken(user);
    console.log("Token generated successfully");

    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user._id,
        email: user.email,
        role: user.role,
      },
    });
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
    const users = await Signup.find({ role: { $ne: "admin" } })
      .select(
        "fullName email phone role createdAt currentAddress permanentAddress",
      )
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: users.length,
      data: users,
    });
  } catch (error) {
    console.error("Error getting users:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};
const updateUser = async (req, res) => {
  try {
    const {
      fullName,
      email,
      password,
      storeName,
      skills,
      role,
      fatherHusbandName,
      cnic,
      currentAddress,
      permanentAddress,
      phone,
      emphone,
      cnicPhotoFront,
      photo,
      diseases,
    } = req.body;

    const updateData = {};

    if (fullName) updateData.fullName = fullName;
    if (email) updateData.email = email;
    if (password) updateData.password = password;
    if (storeName !== undefined) updateData.storeName = storeName;
    if (role) updateData.role = role;
    if (skills !== undefined) updateData.skills = skills;
    if (fatherHusbandName !== undefined)
      updateData.fatherHusbandName = fatherHusbandName;
    if (cnic !== undefined) updateData.cnic = cnic;
    if (currentAddress !== undefined)
      updateData.currentAddress = currentAddress;
    if (permanentAddress !== undefined)
      updateData.permanentAddress = permanentAddress;
    if (phone !== undefined) updateData.phone = phone;
    if (emphone !== undefined) updateData.emphone = emphone;
    if (cnicPhotoFront !== undefined)
      updateData.cnicPhotoFront = cnicPhotoFront;
    if (photo !== undefined) updateData.photo = photo;
    if (diseases !== undefined) updateData.diseases = diseases;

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

const verifyToken = async (req, res) => {
  try {
    // authMiddleware already token verify kar chuka hai
    // req.user mein id available hai
    const user = await Signup.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.json({
      success: true,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        storeName: user.storeName || null,
        skills: user.skills || null,
        storeDescription: user.storeDescription || null,
        fatherHusbandName: user.fatherHusbandName || null,
        cnic: user.cnic || null,
        currentAddress: user.currentAddress || null,
        permanentAddress: user.permanentAddress || null,
        phone: user.phone || null,
        emphone: user.emphone || null,
        cnicPhotoFront: user.cnicPhotoFront || null,
        photo: user.photo || null,
        diseases: user.diseases || null,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
};

const changePassword = async (req, res) => {
  try {
    // ✅ STEP 1: User ID JWT se lo
    // KYUN? Pata chalega kaun password change kar raha
    const userId = req.user.id;

    const { currentPassword, newPassword } = req.body;

    // ✅ STEP 2: Validation
    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: "Current password and new password are required",
      });
    }

    if (newPassword.length < 4) {
      return res.status(400).json({
        success: false,
        message: "New password must be at least 4 characters",
      });
    }

    // ✅ STEP 3: User find karo
    const user = await Signup.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // ✅ STEP 4: Current password verify karo
    // KYUN? Pehle confirm karo ki user current password janta hai
    const isMatch = await user.comparePassword(currentPassword);
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Current password is incorrect",
      });
    }

    // ✅ STEP 5: New password same to nahi?
    const isSamePassword = await user.comparePassword(newPassword);
    if (isSamePassword) {
      return res.status(400).json({
        success: false,
        message: "New password must be different from current password",
      });
    }

    // ✅ STEP 6: Hash new password aur save karo
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(newPassword, salt);
    await user.save();

    console.log(`Password changed for user: ${user.email}`);

    // ✅ STEP 7: Success response
    res.status(200).json({
      success: true,
      message: "Password changed successfully!",
    });
  } catch (error) {
    console.error("Change password error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

export {
  createUser,
  loginUser,
  getAllUsers,
  updateUser,
  deleteUser,
  verifyToken,
  changePassword,
};
