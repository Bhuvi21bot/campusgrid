import { NextRequest, NextResponse } from 'next/server';

const OPPS = [
  { id:'1', title:'Software Engineering Intern', org:'Google', type:'Internship', deadline:'Mar 25, 2025', stipend:'₹80k/mo', tags:['FAANG','CSE/IT'], featured:true, link:'#' },
  { id:'2', title:'Smart India Hackathon 2026', org:'Ministry of Education', type:'Hackathon', deadline:'Apr 1, 2025', stipend:'₹1L prize', tags:['All Branches'], featured:true, link:'#' },
  { id:'3', title:'Full Stack Dev Intern', org:'Swiggy', type:'Internship', deadline:'Apr 5, 2025', stipend:'₹30k/mo', tags:['React','Node.js'], link:'#' },
  { id:'4', title:'ML Bootcamp – NLP Track', org:'IIT Delhi', type:'Workshop', deadline:'Mar 15, 2025', tags:['Python','NLP'], link:'#' },
  { id:'5', title:'CodeChef March Rated Round', org:'CodeChef', type:'Competition', deadline:'Mar 10, 2025', tags:['DSA','CP'], link:'#' },
  { id:'6', title:'Startup Pitch Competition', org:'NSRCEL IIM-B', type:'Competition', deadline:'Apr 1, 2025', stipend:'₹1L prize', tags:['Entrepreneurship'], featured:true, link:'#' },
];

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const type = searchParams.get('type');
  const opps = type && type !== 'All' ? OPPS.filter(o => o.type === type) : OPPS;
  return NextResponse.json(opps);
}
