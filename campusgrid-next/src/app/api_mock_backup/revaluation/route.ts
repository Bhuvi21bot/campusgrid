import { NextRequest, NextResponse } from 'next/server';

const requests: any[] = [];

export async function GET() {
  return NextResponse.json(requests);
}

export async function POST(req: NextRequest) {
  const { subjectCode, subjectName, reason, uid } = await req.json();
  if (!subjectCode || !subjectName) return NextResponse.json({ error: 'Subject required' }, { status: 400 });
  const newReq = {
    id: `REV-${String(requests.length + 1).padStart(3, '0')}`,
    subjectCode, subjectName, reason: reason || '',
    status: 'submitted',
    submittedOn: new Date().toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' }),
    uid: uid || 'anonymous',
  };
  requests.push(newReq);
  return NextResponse.json({ success: true, request: newReq }, { status: 201 });
}
