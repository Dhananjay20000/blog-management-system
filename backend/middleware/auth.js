import jwt from 'jsonwebtoken';

// 1. Authenticate Token Middleware
export const authenticateToken = function (req, res, next) {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
      return res.status(401).json({ success: false, message: 'Access Denied: No Token Provided.' });
    }

    const JWT_SECRET = process.env.JWT_SECRET || 'fallbackSuperSecretKey';
    
    jwt.verify(token, JWT_SECRET, function (err, decodedUser) {
      if (err) {
        return res.status(403).json({ success: false, message: 'Forbidden: Invalid or expired token.' });
      }
      
      req.user = decodedUser;
      return next(); // Explicitly return the Express next middleware trigger
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// 2. Role-Based Access Control Middleware (Explicit Function Return)
export const authorizeRoles = function (...allowedRoles) {
  return function (req, res, next) {
    if (!req.user) {
      return res.status(401).json({ success: false, message: 'Unauthorized: User session context missing.' });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Forbidden: Your security tier (${req.user.role}) does not have permission.`
      });
    }

    return next(); // Explicitly call Express next handler step
  };
};