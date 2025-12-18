import UnAuthorizedException from "../exception/UnAuthorizedException.js";
import User from "../models/User.js";
import bcrypt from "bcrypt";
import ResourceNotFoundException from "../exception/ResourceNotFoundException.js";

class UserService {
  // Find user by email
  findUserByEmail = async (email) => {
    const user = await User.findOne({ email });
    if (!user) {
      throw new ResourceNotFoundException(
        `User not found with email: ${email}`
      );
    }
    return user;
  };

  // Create new user with hashed password
  createUser = async (userData) => {
    const { email, password, name } = userData;

    // Check if user already exists
    const existingUser = await this.existsByEmail(email);
    if (existingUser) {
      throw new Error("User with this email already exists");
    }

    // Hash the password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Create new user with hashed password
    const newUser = new User({
      email: email,
      password: hashedPassword,
      name: name,
      role: "ADMIN",
    });

    return await newUser.save();
  };

  // Verify user password (for login)
  verifyPassword = async (email, password) => {
    const user = await this.findUserByEmail(email);
    const isPasswordValid = await bcrypt.compare(password, user.password);
    return isPasswordValid ? user : null;
  };

  // Find user by ID
  findUserById = async (id) => {
    const user = await User.findById(id).select("-password"); // Exclude password
    if (!user) {
      throw new ResourceNotFoundException(
        `User not found with the given ID: ${id}`
      );
    }
    return user;
  };

  // Delete user by ID
  deleteUserById = async (id) => {
    return await User.findByIdAndDelete(id);
  };

  // Get all users
  getAllUsers = async () => {
    return await User.find().select("-password"); // Exclude passwords
  };

  // Update user by ID
  updateUserById = async (id, updateData) => {
    // If password is being updated, hash it first
    if (updateData.password) {
      const saltRounds = 10;
      updateData.password = await bcrypt.hash(updateData.password, saltRounds);
    }

    const updatedUser = await User.findByIdAndUpdate(id, updateData, {
      new: true,
    }).select("-password"); // Exclude password from response

    if (!updatedUser) {
      throw new ResourceNotFoundException(
        `User not found with the given ID: ${id}`
      );
    }
    return updatedUser;
  };

  // Check if email exists
  existsByEmail = async (email) => {
    const user = await User.findOne({ email });
    return user !== null;
  };

  // Change password
  changePassword = async (userId, currentPassword, newPassword) => {
    const user = await User.findById(userId);

    if (!user) {
      throw new ResourceNotFoundException(`User not found with ID: ${userId}`);
    }

    // Verify current password
    const isCurrentPasswordValid = await bcrypt.compare(
      currentPassword,
      user.password
    );
    if (!isCurrentPasswordValid) {
      throw new Error("Current password is incorrect");
    }

    // Hash new password
    const saltRounds = 10;
    const hashedNewPassword = await bcrypt.hash(newPassword, saltRounds);

    // Update password
    user.password = hashedNewPassword;
    await user.save();

    return { success: true, message: "Password updated successfully" };
  };
}

export default new UserService();
