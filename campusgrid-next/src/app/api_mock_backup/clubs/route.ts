import { NextRequest, NextResponse } from 'next/server';

const CLUBS = [
  { id:'1', name:'TechNova', category:'Technical', members:120, emoji:'💻', description:'Premier coding & competitive programming club.', nextEvent:'Hackathon — Apr 3', recruiting:true, tags:['Coding','CP','Open Source'] },
  { id:'2', name:'Robocraft', category:'Robotics', members:64, emoji:'🤖', description:'Design and build intelligent robots.', nextEvent:'Workshop — Mar 22', recruiting:true, tags:['Electronics','Arduino','AI'] },
  { id:'3', name:'E-Cell', category:'Entrepreneurship', members:85, emoji:'🚀', description:'Nurturing the next generation of founders.', nextEvent:'Pitch Night — Apr 10', recruiting:false, tags:['Startup','Business','Funding'] },
  { id:'4', name:'Artismo', category:'Arts & Culture', members:98, emoji:'🎨', description:'Painting, digital art, photography and cultural fests.', nextEvent:'Exhibition — Mar 30', recruiting:true, tags:['Art','Design','Culture'] },
  { id:'5', name:'Sports Council', category:'Sports', members:200, emoji:'⚽', description:'Inter-college tournaments for all sports.', nextEvent:'Cricket Finals — Apr 8', recruiting:false, tags:['Cricket','Football','Chess'] },
  { id:'6', name:'Research Forum', category:'Academic', members:45, emoji:'🔬', description:'Student-led research across all departments.', nextEvent:'Paper Presentation — Apr 15', recruiting:true, tags:['Research','STEM'] },
];

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const cat = searchParams.get('category');
  const clubs = cat ? CLUBS.filter(c => c.category === cat) : CLUBS;
  return NextResponse.json(clubs);
}
