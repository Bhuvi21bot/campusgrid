// backend/src/routes/auth.ts
import { Router } from 'express';
import crypto from 'crypto';
import { User } from '../models';

const router = Router();
const JWT_SECRET = process.env.JWT_SECRET || 'your_super_secret_jwt_key';

// Helper: Hash password using native crypto
function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.pbkdf2Sync(password, salt, 1000, 64, 'sha512').toString('hex');
  return `${salt}:${hash}`;
}

// Helper: Verify password
function verifyPassword(password: string, stored: string): boolean {
  const [salt, hash] = stored.split(':');
  const newHash = crypto.pbkdf2Sync(password, salt, 1000, 64, 'sha512').toString('hex');
  return hash === newHash;
}

// Helper: Sign a simple token (JSON + HMAC)
function signToken(payload: object): string {
  const str = JSON.stringify(payload);
  const signature = crypto.createHmac('sha256', JWT_SECRET).update(str).digest('hex');
  return Buffer.from(`${str}.${signature}`).toString('base64');
}

router.post('/register', async (req, res) => {
  const { email, password, name, branch, year, semester, rollNo } = req.body;

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ error: 'User already exists' });

    const passwordHash = hashPassword(password);
    const newUser = new User({ 
      email, 
      password: passwordHash, 
      name, 
      branch, 
      year: Number(year) || 1, 
      semester: Number(semester) || 1, 
      rollNo 
    });
    await newUser.save();

    const token = signToken({ uid: newUser._id });
    res.status(201).json({ token, user: newUser });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user || !user.password) return res.status(400).json({ error: 'Invalid credentials' });

    if (!verifyPassword(password, user.password)) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }

    const token = signToken({ uid: user._id });
    res.status(200).json({ token, user });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
