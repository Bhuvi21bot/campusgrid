import { NextRequest, NextResponse } from 'next/server';

const STUDENTS = [
  { id:'1', name:'Priya Sharma', branch:'CSE', year:'3rd', cgpa:9.2, location:'Mumbai', bio:'Full-stack & ML enthusiast. Building tools that matter.', skills:['React','Python','ML'], avatar:'PS', color:'#8b5cf6', open:true, connections:142 },
  { id:'2', name:'Arjun Verma', branch:'ECE', year:'4th', cgpa:8.8, location:'Delhi', bio:'Hardware meets software. Placed @ Qualcomm.', skills:['VLSI','Embedded C','FPGA'], avatar:'AV', color:'#4f6ef7', open:true, connections:98 },
  { id:'3', name:'Sneha Patel', branch:'DS', year:'3rd', cgpa:9.5, location:'Bengaluru', bio:'Data is the new oil and I\'m the refinery.', skills:['TensorFlow','SQL','R'], avatar:'SP', color:'#22c55e', open:false, connections:211 },
  { id:'4', name:'Rohan Mehta', branch:'MECH', year:'4th', cgpa:8.3, location:'Pune', bio:'Robotics + aerospace. ISRO intern 2025.', skills:['AutoCAD','ROS','Python'], avatar:'RM', color:'#f59e0b', open:true, connections:77 },
  { id:'5', name:'Kavya Reddy', branch:'CSE', year:'2nd', cgpa:9.0, location:'Hyderabad', bio:'Frontend wizard. Open source contributor.', skills:['Vue','Figma','CSS'], avatar:'KR', color:'#ec4899', open:true, connections:55 },
  { id:'6', name:'Dev Sharma', branch:'IT', year:'3rd', cgpa:8.6, location:'Noida', bio:'Security researcher and CTF player.', skills:['Cybersec','Linux','Go'], avatar:'DS', color:'#14b8a6', open:false, connections:88 },
];

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get('q')?.toLowerCase();
  const branch = searchParams.get('branch');
  let students = STUDENTS;
  if (q) students = students.filter(s => s.name.toLowerCase().includes(q) || s.skills.some(sk => sk.toLowerCase().includes(q)));
  if (branch && branch !== 'All') students = students.filter(s => s.branch === branch);
  return NextResponse.json(students);
}
