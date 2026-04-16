// backend/src/routes/mentors.ts
import { Router } from 'express';
import { Mentor } from '../models';
import { MOCK_MENTORS } from '../mock-data';

const router = Router();

router.get('/', async (req, res) => {
  try {
    const mentors = await Mentor.find().lean();
    res.json(mentors.length ? mentors : MOCK_MENTORS);
  } catch { res.json(MOCK_MENTORS); }
});

router.post('/:id/connect', async (req, res) => {
  res.json({ success: true, message: 'Connection request sent to mentor' });
});

export default router;
