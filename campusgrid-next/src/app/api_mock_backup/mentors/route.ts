import { NextRequest, NextResponse } from 'next/server';

const MENTORS = [
  { id:'1', name:'Sneha Gupta', year:'4th Year', branch:'CSE', company:'Google (SWE)', skills:['DSA','System Design','FAANG Prep'], rating:5.0, sessions:38, available:true, avatar:'SG', color:'#22c55e', bio:"Cracked FAANG. Let me help you ace your interviews." },
  { id:'2', name:'Arjun Mehta', year:'4th Year', branch:'CSE', company:'Microsoft (SDE)', skills:['Backend','Go','Docker'], rating:4.8, sessions:19, available:true, avatar:'AM', color:'#4f6ef7', bio:'SDE at Microsoft. Backend engineering and system design.' },
  { id:'3', name:'Priya Kapoor', year:'Alumni', branch:'ECE', company:'Qualcomm', skills:['VLSI','Embedded','Core Prep'], rating:4.9, sessions:52, available:false, avatar:'PK', color:'#8b5cf6', bio:'Core electronics placements and GATE preparation.' },
  { id:'4', name:'Rohan Tiwari', year:'4th Year', branch:'IT', company:'ISRO Project', skills:['Research','CAD','GATE Prep'], rating:4.7, sessions:24, available:true, avatar:'RT', color:'#f59e0b', bio:'Research methodology and GATE exam strategy.' },
];

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get('q')?.toLowerCase();
  const mentors = q ? MENTORS.filter(m => m.name.toLowerCase().includes(q) || m.skills.some(s => s.toLowerCase().includes(q)) || m.branch.toLowerCase().includes(q)) : MENTORS;
  return NextResponse.json(mentors);
}
