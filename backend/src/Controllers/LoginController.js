import { Signup } from "../models/SignupSchema.js";

const LoginController = async (req, res) => {
  const { email, password, role } = req.body;

  try {
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please provide email and password",
      });
    }
    const user = await Signup.findOne({ email });
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "invalid email and password",
      });
    }

    if (user.password !== password) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }
    if (role && user.role !== role) {
      return res.status(401).json({
        success: false,
        message: `You are not registered as a ${role}`,
      });
    }

    res.status(200).json({
      success: true,
      message: "Login successful",
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};
export { LoginController };
