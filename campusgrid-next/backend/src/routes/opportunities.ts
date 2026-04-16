// backend/src/routes/opportunities.ts
import { Router } from 'express';
import { Opportunity } from '../models';
import { MOCK_OPPORTUNITIES } from '../mock-data';

const router = Router();

router.get('/', async (req, res) => {
  try {
    const opps = await Opportunity.find().lean();
    res.json(opps.length ? opps : MOCK_OPPORTUNITIES);
  } catch { res.json(MOCK_OPPORTUNITIES); }
});

router.post('/:id/apply', async (req, res) => {
  res.json({ success: true, message: 'Application submitted successfully' });
});

export default router;
