import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

class AuthService {

  static generateAccessToken(payload, expiresIn = "24h") {
    const secretKey = process.env.JWT_SECRET_KEY;
    
    if (!secretKey) {
      throw new Error("JWT_SECRET is not defined in environment variables");
    }
    console.log("payload:" ,payload);
    
    return jwt.sign(payload, secretKey, { expiresIn });
  }

  static verifyAccessToken(token) {
    const secretKey = process.env.JWT_SECRET_KEY;
    
    if (!secretKey) {
      throw new Error("JWT_SECRET is not defined in environment variables");
    }
    
    try {
      const decoded = jwt.verify(token, secretKey);
      return {
        valid: true,
        expired: false,
        decoded,
        message: "Token is valid",
      };
    } catch (error) {
      if (error.name === "TokenExpiredError") {
        return {
          valid: false,
          expired: true,
          decoded: null,
          message: "Token has expired",
        };
      }
      return {
        valid: false,
        expired: false,
        decoded: null,
        message: "Invalid token",
      };
    }
  }
}


export default AuthService;