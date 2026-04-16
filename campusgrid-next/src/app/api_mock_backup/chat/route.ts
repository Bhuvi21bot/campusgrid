import { NextRequest, NextResponse } from 'next/server';

const SYSTEM = `You are CampusGrid AI — a friendly, knowledgeable campus assistant for Indian engineering college students.
Help with: clubs & activities, internships & placements, academics & grades, revaluation process, campus life, career guidance, technical skills, and general student queries.
Be warm, practical, and concise. Format well with bullet points when helpful. Use relevant emojis occasionally.`;

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();
    if (!messages?.length) return NextResponse.json({ error: 'messages required' }, { status: 400 });

    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY || '',
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        system: SYSTEM,
        messages: messages.map((m: any) => ({ role: m.role, content: m.content })),
      }),
    });

    if (!res.ok) {
      const err = await res.json();
      return NextResponse.json({ error: err.error?.message || 'AI error' }, { status: 502 });
    }

    const data = await res.json();
    const text = data.content?.map((c: any) => c.text || '').join('') || '';
    return NextResponse.json({ message: text });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
