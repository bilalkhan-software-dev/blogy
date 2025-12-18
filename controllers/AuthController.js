import AuthService from "../services/AuthService.js";
import UserService from "../services/UserService.js";

class AuthController {
  // Register new user
  register = async (req, res) => {
    try {
      const userData = req.body;

      // Create user
      const user = await UserService.createUser(userData);

      // Generate JWT token
      const token = AuthService.generateAccessToken({
        userId: user._id || user.id,
        email: user.email,
        role: user.role,
      });

      return res.status(201).json({
        success: true,
        message: "User registered successfully",
        data: {
          user,
          token,
        },
      });
    } catch (error) {
      if (error.message.includes("already exists")) {
        return res.status(409).json({
          success: false,
          message: error.message,
        });
      }
      return res.status(500).json({
        success: false,
        message: "Error registering user",
        error: error.message,
      });
    }
  };

  // Login user
  login = async (req, res) => {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({
          success: false,
          message: "Email and password are required",
        });
      }

      // Verify credentials
      const user = await UserService.verifyPassword(email, password);

      if (!user) {
        return res.status(401).json({
          success: false,
          message: "Invalid email or password",
        });
      }

      // Generate JWT token
      const token = AuthService.generateAccessToken({
        userId: user._id || user.id,
        email: user.email,
        role: user.role,
      });

      return res.status(200).json({
        success: true,
        message: "Login successful",
        data: {
          token,
        },
      });
    } catch (error) {
      return res.status(401).json({
        success: false,
        message: error.message || "Invalid credentials",
      });
    }
  };

  // // Logout (client-side token invalidation)
  // logout = async (req, res) => {
  //   return res.status(200).json({
  //     success: true,
  //     message: "Logged out successfully",
  //   });
  // };
}

export default new AuthController();
