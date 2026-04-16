export const STUDENTS = [
  { id: '1', name: 'Priya Sharma', branch: 'CSE', year: '3rd', cgpa: 9.2, location: 'Mumbai', bio: 'Full-stack & ML. Building tools that matter.', skills: ['React', 'Python', 'ML'], avatar: 'PS', color: '#8b5cf6', open: true, connections: 142 },
  { id: '2', name: 'Arjun Verma', branch: 'ECE', year: '4th', cgpa: 8.8, location: 'Delhi', bio: 'Hardware meets software. Placed @ Qualcomm.', skills: ['VLSI', 'Embedded C', 'FPGA'], avatar: 'AV', color: '#4f6ef7', open: true, connections: 98 },
  { id: '3', name: 'Sneha Patel', branch: 'DS', year: '3rd', cgpa: 9.5, location: 'Bengaluru', bio: "Data is the new oil and I'm the refinery.", skills: ['TensorFlow', 'SQL', 'R'], avatar: 'SP', color: '#22c55e', open: false, connections: 211 },
  { id: '4', name: 'Rohan Mehta', branch: 'MECH', year: '4th', cgpa: 8.3, location: 'Pune', bio: 'Robotics + aerospace. ISRO intern 2025.', skills: ['AutoCAD', 'ROS', 'Python'], avatar: 'RM', color: '#f59e0b', open: true, connections: 77 },
  { id: '5', name: 'Kavya Reddy', branch: 'CSE', year: '2nd', cgpa: 9.0, location: 'Hyderabad', bio: 'Frontend wizard. Open source contributor.', skills: ['Vue', 'Figma', 'CSS'], avatar: 'KR', color: '#ec4899', open: true, connections: 55 },
  { id: '6', name: 'Dev Sharma', branch: 'IT', year: '3rd', cgpa: 8.6, location: 'Noida', bio: 'Security researcher and CTF player.', skills: ['Cybersec', 'Linux', 'Go'], avatar: 'DS', color: '#14b8a6', open: false, connections: 88 },
  { id: '7', name: 'Aarav Joshi', branch: 'CSE', year: '2nd', cgpa: 8.9, location: 'Jaipur', bio: 'Competitive programmer and hackathon enthusiast.', skills: ['C++', 'Java', 'DSA'], avatar: 'AJ', color: '#f43f5e', open: true, connections: 64 },
  { id: '8', name: 'Meera Iyer', branch: 'IT', year: '4th', cgpa: 9.1, location: 'Chennai', bio: 'AI researcher and paper writer.', skills: ['PyTorch', 'Transformers', 'NLP'], avatar: 'MI', color: '#6366f1', open: true, connections: 119 },
];

export const CLUBS = [
  { id: '1', name: 'TechNova', category: 'Technical', members: 120, icon: 'bi-mortarboard-fill', description: 'Premier coding & competitive programming club. We host hackathons, DSA workshops, and open-source sprints.', nextEvent: 'Hackathon — Apr 3', recruiting: true, tags: ['Coding', 'CP', 'Open Source'] },
  { id: '2', name: 'Robocraft', category: 'Robotics', members: 64, icon: 'bi-robot', description: 'Design and build intelligent robots. We compete in national Robocon and IIT Bombay events.', nextEvent: 'Workshop — Mar 22', recruiting: true, tags: ['Electronics', 'Arduino', 'AI'] },
  { id: '3', name: 'E-Cell', category: 'Entrepreneurship', members: 85, icon: 'bi-rocket-takeoff-fill', description: 'Nurturing the next generation of founders. Pitch competitions, startup mentorship, and investor meets.', nextEvent: 'Pitch Night — Apr 10', recruiting: false, tags: ['Startup', 'Business', 'Funding'] },
  { id: '4', name: 'Artismo', category: 'Arts & Culture', members: 98, icon: 'bi-palette-fill', description: 'Painting, digital art, photography and cultural fests. Express, create, and inspire.', nextEvent: 'Exhibition — Mar 30', recruiting: true, tags: ['Art', 'Design', 'Culture'] },
  { id: '5', name: 'Sports Council', category: 'Sports', members: 200, icon: 'bi-dribbble', description: 'Organizes inter-college and intra-college tournaments for cricket, football, badminton, chess and more.', nextEvent: 'Cricket Finals — Apr 8', recruiting: false, tags: ['Cricket', 'Football', 'Chess'] },
  { id: '6', name: 'Research Forum', category: 'Academic', members: 45, icon: 'bi-microscope', description: 'Student-led research across all departments. Paper presentations, journal clubs, and faculty connect.', nextEvent: 'Paper Presentation — Apr 15', recruiting: true, tags: ['Research', 'Publications', 'STEM'] },
  { id: '7', name: 'Music Society', category: 'Arts & Culture', members: 73, icon: 'bi-music-note-beamed', description: 'Classical, fusion and indie music. Perform at college fests and inter-college competitions.', nextEvent: 'Open Mic — Apr 2', recruiting: true, tags: ['Music', 'Performance', 'Culture'] },
  { id: '8', name: 'Debate Club', category: 'Academic', members: 55, icon: 'bi-mic-fill', description: 'Parliamentary and MUN-style debating. Build your public speaking and argumentation skills.', nextEvent: 'Inter-college Debate — Apr 20', recruiting: false, tags: ['Debate', 'MUN', 'Public Speaking'] },
];

export const OPPORTUNITIES = [
  { id: '1', title: 'Software Engineering Intern', org: 'Google', type: 'Internship', deadline: 'Mar 25', stipend: '₹80k/mo', tags: ['FAANG', 'CSE/IT'], featured: true, color: '#4f6ef7', icon: 'bi-briefcase-fill' },
  { id: '2', title: 'Smart India Hackathon 2026', org: 'Ministry of Education', type: 'Hackathon', deadline: 'Apr 1', stipend: '₹1L prize', tags: ['All Branches'], featured: true, color: '#f59e0b', icon: 'bi-lightning-fill' },
  { id: '3', title: 'Full Stack Dev Intern', org: 'Swiggy', type: 'Internship', deadline: 'Apr 5', stipend: '₹30k/mo', tags: ['React', 'Node.js'], color: '#22c55e', icon: 'bi-briefcase-fill' },
  { id: '4', title: 'ML Bootcamp – NLP Track', org: 'IIT Delhi', type: 'Workshop', deadline: 'Mar 15', tags: ['Python', 'NLP'], color: '#8b5cf6', icon: 'bi-book-fill' },
  { id: '5', title: 'CodeChef Rated Round', org: 'CodeChef', type: 'Competition', deadline: 'Mar 10', tags: ['DSA', 'CP'], color: '#ec4899', icon: 'bi-trophy-fill' },
  { id: '6', title: 'Startup Pitch Competition', org: 'NSRCEL IIM-B', type: 'Competition', deadline: 'Apr 1', stipend: '₹1L prize', tags: ['Entrepreneur'], featured: true, color: '#14b8a6', icon: 'bi-rocket-takeoff-fill' },
  { id: '7', title: 'Backend Engineer Intern', org: 'Razorpay', type: 'Internship', deadline: 'Apr 12', stipend: '₹40k/mo', tags: ['Node.js', 'Go'], color: '#4f6ef7', icon: 'bi-briefcase-fill' },
  { id: '8', title: 'Data Science Workshop', org: 'Analytics Vidhya', type: 'Workshop', deadline: 'Apr 8', tags: ['Python', 'Statistics'], color: '#f59e0b', icon: 'bi-book-fill' },
];

export const MENTORS = [
  { id: '1', name: 'Sneha Gupta', year: '4th Year', branch: 'CSE', company: 'Google (SWE)', skills: ['DSA', 'System Design', 'FAANG Prep'], rating: 5.0, sessions: 38, available: true, avatar: 'SG', color: '#22c55e', bio: "Cracked FAANG. Let me help you ace your interviews." },
  { id: '2', name: 'Arjun Mehta', year: '4th Year', branch: 'CSE', company: 'Microsoft (SDE)', skills: ['Backend', 'Go', 'Docker'], rating: 4.8, sessions: 19, available: true, avatar: 'AM', color: '#4f6ef7', bio: 'SDE at Microsoft. Backend engineering and system design.' },
  { id: '3', name: 'Priya Kapoor', year: 'Alumni', branch: 'ECE', company: 'Qualcomm', skills: ['VLSI', 'Embedded', 'Core Prep'], rating: 4.9, sessions: 52, available: false, avatar: 'PK', color: '#8b5cf6', bio: 'Core electronics placements and GATE preparation.' },
  { id: '4', name: 'Rohan Tiwari', year: '4th Year', branch: 'IT', company: 'ISRO Project', skills: ['Research', 'CAD', 'GATE Prep'], rating: 4.7, sessions: 24, available: true, avatar: 'RT', color: '#f59e0b', bio: 'Research methodology and GATE exam strategy.' },
  { id: '5', name: 'Divya Nair', year: 'Alumni', branch: 'CSE', company: 'Amazon (SDE-II)', skills: ['Java', 'AWS', 'Distributed Systems'], rating: 4.9, sessions: 41, available: true, avatar: 'DN', color: '#f43f5e', bio: 'Amazon SDE-II. Expertise in large-scale distributed systems.' },
  { id: '6', name: 'Karan Shah', year: '3rd Year', branch: 'DS', company: 'Flipkart Intern', skills: ['ML', 'Data Analysis', 'Python'], rating: 4.6, sessions: 15, available: true, avatar: 'KS', color: '#14b8a6', bio: 'Data science intern. Helping juniors break into ML roles.' },
];

export const SUBJECTS = [
  { name: 'Data Structures & Algorithms', code: 'CS301', credits: 4, grade: 'O', gp: 10, att: 92 },
  { name: 'Operating Systems', code: 'CS302', credits: 4, grade: 'A+', gp: 9, att: 88 },
  { name: 'Computer Networks', code: 'CS303', credits: 3, grade: 'A', gp: 8, att: 76 },
  { name: 'Database Management', code: 'CS304', credits: 3, grade: 'A+', gp: 9, att: 94 },
  { name: 'Software Engineering', code: 'CS305', credits: 3, grade: 'B+', gp: 7, att: 81 },
];

export const SEM_HISTORY = [
  { sem: 'Sem 1', sgpa: 7.8 }, { sem: 'Sem 2', sgpa: 8.2 },
  { sem: 'Sem 3', sgpa: 9.1 }, { sem: 'Sem 4', sgpa: 8.8 },
];

export const GRADE_CLR: Record<string, string> = {
  O: '#22c55e', 'A+': '#4f6ef7', A: '#0ea5e9', 'B+': '#f59e0b', B: '#f97316'
};

export const REV_SUBJECTS = [
  'CS301 — Data Structures', 'CS302 — Operating Systems',
  'CS303 — Computer Networks', 'CS304 — DBMS',
  'CS305 — Software Engineering', 'MA301 — Engineering Maths III',
];

export const LEADERBOARD_DATA = [
  { id: '1', name: 'Rahul Kumar', lcRating: 2150, ccRating: 4, branch: 'CSE', class: 'A', rankCollege: 1, rankBranch: 1, rankClass: 1 },
  { id: '2', name: 'Aarav Joshi', lcRating: 1980, ccRating: 3, branch: 'CSE', class: 'A', rankCollege: 3, rankBranch: 2, rankClass: 2 },
  { id: '3', name: 'Priya Sharma', lcRating: 2050, ccRating: 4, branch: 'CSE', class: 'B', rankCollege: 2, rankBranch: 3, rankClass: 1 },
  { id: '4', name: 'Sneha Patel', lcRating: 1850, ccRating: 3, branch: 'DS', class: 'A', rankCollege: 5, rankBranch: 1, rankClass: 1 },
  { id: '5', name: 'Arjun Verma', lcRating: 1820, ccRating: 3, branch: 'ECE', rankCollege: 8, rankBranch: 1, rankClass: 1 },
  { id: '6', name: 'Dev Sharma', lcRating: 1900, ccRating: 4, branch: 'IT', rankCollege: 4, rankBranch: 1, rankClass: 1 },
];

export const ACHIEVEMENTS = [
  { id: '1', title: 'Google Summer of Code 2024', org: 'Google', date: 'Aug 2024', certificate: 'https://example.com/cert/gsoc2024', icon: 'bi-rocket-takeoff-fill' },
  { id: '2', title: 'Top 1% Global - LeetCode Weekly #402', org: 'LeetCode', date: 'June 2024', certificate: 'https://example.com/cert/lc402', icon: 'bi-code-slash' },
  { id: '3', title: 'Smart India Hackathon Finalist', org: 'Govt of India', date: 'Dec 2023', certificate: 'https://example.com/cert/sih2023', icon: 'bi-trophy-fill' },
  { id: '4', title: 'Microsoft Imagine Cup 2nd Runner Up', org: 'Microsoft', date: 'May 2023', certificate: 'https://example.com/cert/micup2023', icon: 'bi-award-fill' },
];
