// backend/src/index.ts
import 'dotenv/config';
import 'express-async-errors';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import mongoose from 'mongoose';

import studentsRouter from './routes/students';
import clubsRouter from './routes/clubs';
import opportunitiesRouter from './routes/opportunities';
import mentorsRouter from './routes/mentors';
import dashboardRouter from './routes/dashboard';
import revaluationRouter from './routes/revaluation';
import chatRouter from './routes/chat';
import authRouter from './routes/auth';

const app = express();
const PORT = process.env.PORT || 5000;

// ── Middleware ─────────────────────────────────────────────
app.use(helmet());
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:3000', credentials: true }));
app.use(express.json());
app.use(morgan('dev'));

// Root route
app.get('/', (req, res) => {
  res.json({ status: 'success', message: 'CampusGrid API is running' });
});

// Favicon handler
app.get('/favicon.ico', (req, res) => res.status(204).end());

// ── Routes ─────────────────────────────────────────────────
app.use('/api/auth', authRouter);
app.use('/api/students', studentsRouter);
app.use('/api/clubs', clubsRouter);
app.use('/api/opportunities', opportunitiesRouter);
app.use('/api/mentors', mentorsRouter);
app.use('/api/dashboard', dashboardRouter);
app.use('/api/revaluation', revaluationRouter);
app.use('/api/chat', chatRouter);

app.get('/api/health', (_, res) => res.json({ status: 'ok', timestamp: new Date().toISOString() }));

// ── Error handler ──────────────────────────────────────────
app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: err.message });
});

// ── DB + Start ─────────────────────────────────────────────
async function start() {
  try {
    if (process.env.MONGODB_URI) {
      await mongoose.connect(process.env.MONGODB_URI);
      console.log('✅ MongoDB connected');
    } else {
      console.log('⚠️  No MONGODB_URI — running with mock data');
    }
    app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
  } catch (err) {
    console.error('Failed to start:', err);
    process.exit(1);
  }
}

start();

export default app;
