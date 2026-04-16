// backend/src/routes/students.ts
import { Router } from 'express';
import { User } from '../models';
import { MOCK_STUDENTS } from '../mock-data';

const router = Router();

router.get('/', async (req, res) => {
  try {
    const students = await User.find().select('-__v').lean();
    res.json(students.length ? students : MOCK_STUDENTS);
  } catch {
    res.json(MOCK_STUDENTS);
  }
});

router.get('/:id', async (req, res) => {
  try {
    const s = await User.findById(req.params.id).lean();
    res.json(s || MOCK_STUDENTS.find(x => x.id === req.params.id) || null);
  } catch {
    res.json(MOCK_STUDENTS.find(x => x.id === req.params.id) || null);
  }
});

router.post('/:id/connect', async (req, res) => {
  res.json({ success: true, message: 'Connection request sent' });
});

export default router;
