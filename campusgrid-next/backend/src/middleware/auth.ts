import { Request, Response, NextFunction } from 'express';
import crypto from 'crypto';

const JWT_SECRET = process.env.JWT_SECRET || 'your_super_secret_jwt_key';

export interface AuthRequest extends Request {
  uid?: string;
  user?: any;
}

// Helper: Verify the custom token (native crypto)
function verifyToken(token: string): any {
  try {
    const decoded = Buffer.from(token, 'base64').toString();
    const [str, signature] = decoded.split('.');
    
    // Re-sign to verify signature
    const expected = crypto.createHmac('sha256', JWT_SECRET).update(str).digest('hex');
    if (signature !== expected) return null;
    
    return JSON.parse(str);
  } catch {
    return null;
  }
}

export async function requireAuth(req: AuthRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'No token provided' });
  }

  const token = authHeader.split('Bearer ')[1];
  const decoded = verifyToken(token);
  
  if (!decoded) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }

  req.uid = decoded.uid;
  req.user = decoded;
  next();
}

export function optionalAuth(req: AuthRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) return next();
  requireAuth(req, res, next);
}
