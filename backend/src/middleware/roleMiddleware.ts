
import { Request, Response, NextFunction } from 'express';

// Extend Express Request type to include 'user' property
interface AuthenticatedRequest extends Request {
  user?: {
    role: string;
    // add other user properties if needed
  };
}

export function requireRole(roles: string[]) {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    // Assume req.user is set by authentication middleware (to be added for JWT)
    const user = req.user;
    if (!user || !roles.includes(user.role)) {
      return res.status(403).json({ message: 'Forbidden: insufficient role' });
    }
    next();
  };
}