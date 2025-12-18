import { model, Schema } from "mongoose";

const userSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters long"],
    },
    role: {
      enum: ["USER", "ADMIN"],
      type: String,
      default: "USER",
    },
  },
  {
    timestamps: true,
  }
);

const User = model("User", userSchema);

export default User;
