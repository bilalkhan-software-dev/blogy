import ResourceNotFoundException from "../exception/ResourceNotFoundException.js";
import UserService from "../services/UserService.js";

class UserController {
  // Get all users (Admin only)
  getAllUsers = async (req, res) => {
    try {
      const users = await UserService.getAllUsers();
      return res.status(200).json({
        success: true,
        message: "Users retrieved successfully",
        data: users,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Error fetching users",
        error: error.message,
      });
    }
  };

  // Get user by ID
  getUserById = async (req, res) => {
    try {
      const { id } = req.params;
      const user = await UserService.findUserById(id);
      
      return res.status(200).json({
        success: true,
        message: "User retrieved successfully",
        data: user,
      });
    } catch (error) {
      if (error instanceof ResourceNotFoundException) {
        return res.status(404).json({
          success: false,
          message: error.message,
        });
      }
      return res.status(500).json({
        success: false,
        message: "Error fetching user",
        error: error.message,
      });
    }
  };

  // Get current user profile
  getCurrentUser = async (req, res) => {
    try {
      const userId = req.user?.userId || req.user?.id;
      const user = await UserService.findUserById(userId);
      
      return res.status(200).json({
        success: true,
        message: "Profile retrieved successfully",
        data: user,
      });
    } catch (error) {
      if (error instanceof ResourceNotFoundException) {
        return res.status(404).json({
          success: false,
          message: "User not found",
        });
      }
      return res.status(500).json({
        success: false,
        message: "Error fetching profile",
        error: error.message,
      });
    }
  };

  // Update user profile
  updateUser = async (req, res) => {
    try {
      const userId = req.user?.userId || req.user?.id;
      const updateData = req.body;
      
      // Prevent updating sensitive fields
      const { password, role, email, ...allowedUpdates } = updateData;
      
      if (password) {
        return res.status(400).json({
          success: false,
          message: "Use /change-password endpoint to update password",
        });
      }
      
      if (role && req.user?.role !== "ADMIN") {
        return res.status(403).json({
          success: false,
          message: "Only admins can change roles",
        });
      }
      
      // Allow email update only if not changing to existing email
      if (email) {
        const emailExists = await UserService.existsByEmail(email);
        if (emailExists) {
          return res.status(400).json({
            success: false,
            message: "Email already in use",
          });
        }
      }
      
      const updatedUser = await UserService.updateUserById(userId, updateData);
      
      return res.status(200).json({
        success: true,
        message: "Profile updated successfully",
        data: updatedUser,
      });
    } catch (error) {
      if (error instanceof ResourceNotFoundException) {
        return res.status(404).json({
          success: false,
          message: "User not found",
        });
      }
      return res.status(500).json({
        success: false,
        message: "Error updating profile",
        error: error.message,
      });
    }
  };

  // Delete user account
  deleteUser = async (req, res) => {
    try {
      const userId = req.user?.userId || req.user?.id;
      await UserService.deleteUserById(userId);
      
      return res.status(200).json({
        success: true,
        message: "Account deleted successfully",
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Error deleting account",
        error: error.message,
      });
    }
  };

  // Change password
  changePassword = async (req, res) => {
    try {
      const userId = req.user?.userId || req.user?.id;
      const { currentPassword, newPassword } = req.body;
      
      if (!currentPassword || !newPassword) {
        return res.status(400).json({
          success: false,
          message: "Current password and new password are required",
        });
      }
      
      const result = await UserService.changePassword(userId, currentPassword, newPassword);
      
      return res.status(200).json({
        success: true,
        message: result.message,
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  };

  // Admin: Update any user
  adminUpdateUser = async (req, res) => {
    try {
      // Check if requester is admin
      if (req.user?.role !== "ADMIN") {
        return res.status(403).json({
          success: false,
          message: "Admin access required",
        });
      }
      
      const { id } = req.params;
      const updateData = req.body;
      
      const updatedUser = await UserService.updateUserById(id, updateData);
      
      return res.status(200).json({
        success: true,
        message: "User updated successfully",
        data: updatedUser,
      });
    } catch (error) {
      if (error instanceof ResourceNotFoundException) {
        return res.status(404).json({
          success: false,
          message: error.message,
        });
      }
      return res.status(500).json({
        success: false,
        message: "Error updating user",
        error: error.message,
      });
    }
  };

  // Admin: Delete any user
  adminDeleteUser = async (req, res) => {
    try {
      // Check if requester is admin
      if (req.user?.role !== "ADMIN") {
        return res.status(403).json({
          success: false,
          message: "Admin access required",
        });
      }
      
      const { id } = req.params;
      await UserService.deleteUserById(id);
      
      return res.status(200).json({
        success: true,
        message: "User deleted successfully",
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Error deleting user",
        error: error.message,
      });
    }
  };
}

// Create and export controller instance
export default new UserController();