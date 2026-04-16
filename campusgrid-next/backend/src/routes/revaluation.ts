// backend/src/routes/revaluation.ts
import { Router } from 'express';
import { Revaluation } from '../models';
import { z } from 'zod';
import Razorpay from 'razorpay';
import crypto from 'crypto';

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || 'placeholder_key_id',
  key_secret: process.env.RAZORPAY_KEY_SECRET || 'placeholder_key_secret',
});

const router = Router();

const RevaluationSchema = z.object({
  studentId: z.string(),
  subject: z.string().min(1),
  semester: z.number().min(1).max(8),
  currentMarks: z.number().min(0).max(100),
  reason: z.string().min(10),
  amount: z.number().optional(),
});

router.get('/', async (req, res) => {
  const { studentId = '1' } = req.query;
  try {
    const requests = await Revaluation.find({ studentId }).sort({ createdAt: -1 }).lean();
    res.json(requests);
  } catch { res.json([]); }
});

router.post('/', async (req, res) => {
  const data = RevaluationSchema.safeParse(req.body);
  if (!data.success) return res.status(400).json({ error: data.error.errors });

  try {
    const rev = await Revaluation.create(data.data);
    res.status(201).json(rev);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.patch('/:id/status', async (req, res) => {
  const { status } = req.body;
  if (!['Under Review', 'Approved', 'Rejected'].includes(status)) {
    return res.status(400).json({ error: 'Invalid status' });
  }
  try {
    const rev = await Revaluation.findByIdAndUpdate(req.params.id, { status }, { new: true });
    res.json(rev);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/create-order', async (req, res) => {
  const { amount, currency = 'INR', receipt } = req.body;
  try {
    const options = {
      amount: Math.round(amount * 100), // amount in the smallest currency unit
      currency,
      receipt,
    };
    const order = await razorpay.orders.create(options);
    res.json(order);
  } catch (err: any) {
    console.error('Razorpay Order Error:', err);
    res.status(500).json({ error: err.message });
  }
});

router.post('/verify-payment', async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature, revaluationId } = req.body;

  const body = razorpay_order_id + "|" + razorpay_payment_id;
  const expectedSignature = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET || 'placeholder_key_secret')
    .update(body.toString())
    .digest("hex");

  if (expectedSignature === razorpay_signature) {
    try {
      const rev = await Revaluation.findByIdAndUpdate(revaluationId, {
        paymentStatus: 'Completed',
        razorpayOrderId: razorpay_order_id,
        razorpayPaymentId: razorpay_payment_id,
        razorpaySignature: razorpay_signature,
      }, { new: true });
      res.json({ status: 'ok', revaluation: rev });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  } else {
    res.status(400).json({ status: 'failed', error: 'Signature verification failed' });
  }
});

export default router;
