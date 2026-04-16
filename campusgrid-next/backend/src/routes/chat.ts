// backend/src/routes/chat.ts
import { Router } from 'express';
import Anthropic from '@anthropic-ai/sdk';

const router = Router();

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const SYSTEM_PROMPT = `You are CampusGrid AI — a friendly, knowledgeable campus assistant for Indian engineering college students.
Help with: clubs & activities, internships & placements, academics & grades, revaluation process, campus life, career guidance, technical skills, and general student queries.
Be warm, practical, and concise. Format well with bullet points when helpful. Use relevant emojis occasionally.`;

router.post('/', async (req, res) => {
  const { messages } = req.body;
  if (!messages?.length) return res.status(400).json({ error: 'messages required' });

  try {
    const response = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1000,
      system: SYSTEM_PROMPT,
      messages: messages.map((m: any) => ({ role: m.role, content: m.content })),
    });
    const text = response.content.map(c => c.type === 'text' ? c.text : '').join('');
    res.json({ message: text });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
