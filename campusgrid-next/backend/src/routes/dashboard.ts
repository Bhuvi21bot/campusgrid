// backend/src/routes/dashboard.ts
import { Router } from 'express';
import { Academics } from '../models';
import { MOCK_ACADEMICS } from '../mock-data';

const router = Router();

router.get('/academics', async (req, res) => {
  try {
    const data = await Academics.findOne({ studentId: '1' }).lean();
    res.json(data || MOCK_ACADEMICS);
  } catch { res.json(MOCK_ACADEMICS); }
});

export default router;
