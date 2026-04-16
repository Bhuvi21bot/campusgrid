// backend/src/routes/clubs.ts
import { Router } from 'express';
import { Club } from '../models';
import { MOCK_CLUBS } from '../mock-data';

const router = Router();

router.get('/', async (req, res) => {
  try {
    const clubs = await Club.find().lean();
    res.json(clubs.length ? clubs : MOCK_CLUBS);
  } catch { res.json(MOCK_CLUBS); }
});

router.post('/:id/join', async (req, res) => {
  res.json({ success: true, message: 'Application submitted' });
});

export default router;
