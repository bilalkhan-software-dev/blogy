import AuthService from "../services/AuthService.js";

export const authenticate = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "No token provided",
      });
    }

    const token = authHeader.split(" ")[1];
    const result = AuthService.verifyAccessToken(token);

    if (!result.valid) {
      return res.status(401).json({
        success: false,
        message: result.message,
      });
    }

    // Attach user info to request
    req.user = result.decoded;
    next();
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Authentication error",
      error: error.message,
    });
  }
};

/**
 * Role-based authorization middleware
 * @param {...string} roles - Allowed roles for the route
 * @returns {Function} Express middleware function
 */
export const authorize = (...roles) => {
  return (req, res, next) => {
    // Check authentication
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: "UNAUTHORIZED",
        message: "Authentication required",
        timestamp: new Date().toISOString(),
      });
    }

    // Log authorization attempt (use a logger in production)
    console.log(
      `[AUTH] User: ${req.user.id || req.user.email}, Role: ${
        req.user.role
      }, Required: [${roles.join(", ")}]`
    );

    // Check authorization
    if (roles.length === 0 || roles.includes(req.user.role)) {
      return next();
    }

    // Permission denied
    return res.status(403).json({
      success: false,
      error: "FORBIDDEN",
      message: "You do not have permission to access this resource",
      requiredRoles: roles,
      userRole: req.user.role,
      timestamp: new Date().toISOString(),
    });
  };
};
