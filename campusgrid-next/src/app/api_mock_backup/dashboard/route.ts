import { NextRequest, NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    student: { name: 'Rahul Kumar', rollNo: '21CS056', branch: 'CSE', year: 3, semester: 5, cgpa: 8.9 },
    currentSem: {
      sgpa: 8.87,
      subjects: [
        { name:'Data Structures & Algorithms', code:'CS301', credits:4, grade:'O', gp:10, attendance:92 },
        { name:'Operating Systems', code:'CS302', credits:4, grade:'A+', gp:9, attendance:88 },
        { name:'Computer Networks', code:'CS303', credits:3, grade:'A', gp:8, attendance:76 },
        { name:'Database Management', code:'CS304', credits:3, grade:'A+', gp:9, attendance:94 },
        { name:'Software Engineering', code:'CS305', credits:3, grade:'B+', gp:7, attendance:81 },
      ],
    },
    history: [
      { semester:1, sgpa:7.8 }, { semester:2, sgpa:8.2 },
      { semester:3, sgpa:9.1 }, { semester:4, sgpa:8.8 },
    ],
    revaluations: [
      { id:'REV-001', subject:'Computer Networks', code:'CS303', status:'completed', originalGrade:'B', revisedGrade:'B+', submittedOn:'Feb 10, 2025', remarks:'Marks revised after re-evaluation of Q4(b)' },
      { id:'REV-002', subject:'Engineering Maths III', code:'MA301', status:'under_review', originalGrade:'B+', submittedOn:'Feb 15, 2025' },
    ],
  });
}
