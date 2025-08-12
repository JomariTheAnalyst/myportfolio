// lib/auth.ts
import jwt from 'jsonwebtoken';
import { NextApiRequest } from 'next';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

export interface AuthPayload {
  role: string;
  timestamp: number;
  iat?: number;
  exp?: number;
}

export function verifyToken(token: string): AuthPayload | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as AuthPayload;
    return decoded;
  } catch (error) {
    return null;
  }
}

export function getTokenFromRequest(req: NextApiRequest): string | null {
  // Try to get token from cookie first
  const cookieToken = req.cookies['auth-token'];
  if (cookieToken) {
    return cookieToken;
  }

  // Fallback to Authorization header
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.substring(7);
  }

  return null;
}

export function isAuthenticated(req: NextApiRequest): boolean {
  const token = getTokenFromRequest(req);
  if (!token) {
    return false;
  }

  const payload = verifyToken(token);
  return payload !== null && payload.role === 'admin';
}

export function requireAuth(handler: (req: NextApiRequest, res: any) => Promise<void>) {
  return async (req: NextApiRequest, res: any) => {
    if (!isAuthenticated(req)) {
      return res.status(401).json({ error: 'Authentication required' });
    }
    
    return handler(req, res);
  };
}

export function generateToken(payload: Omit<AuthPayload, 'iat' | 'exp'>): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '24h' });
}

