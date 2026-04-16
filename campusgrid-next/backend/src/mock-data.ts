// backend/src/mock-data.ts
export const MOCK_STUDENTS = [
  { id: '1', name: 'Priya Sharma', branch: 'CSE', year: '3rd', cgpa: 9.2, location: 'Mumbai', bio: 'Full-stack & ML. Building tools that matter.', skills: ['React', 'Python', 'ML'], avatar: 'P', color: '#8b5cf6', open: true, connections: 142 },
  { id: '2', name: 'Arjun Verma', branch: 'ECE', year: '4th', cgpa: 8.8, location: 'Delhi', bio: 'Hardware meets software. Placed @ Qualcomm.', skills: ['VLSI', 'Embedded C', 'FPGA'], avatar: 'A', color: '#3b82f6', open: true, connections: 98 },
  { id: '3', name: 'Sneha Patel', branch: 'DS', year: '3rd', cgpa: 9.5, location: 'Bengaluru', bio: "Data is the new oil and I'm the refinery.", skills: ['TensorFlow', 'SQL', 'R'], avatar: 'S', color: '#22c55e', open: false, connections: 211 },
  { id: '4', name: 'Rohan Mehta', branch: 'MECH', year: '4th', cgpa: 8.3, location: 'Pune', bio: "Robotics + aerospace. ISRO intern '25.", skills: ['AutoCAD', 'ROS', 'Python'], avatar: 'R', color: '#f59e0b', open: true, connections: 77 },
];

export const MOCK_CLUBS = [
  { id: '1', name: 'CodeCraft Club', category: 'Technical', emoji: '💻', description: 'Coding competitions, hackathons and open-source projects.', memberCount: 120, isRecruiting: true, color: '#3b82f6', tags: ['Coding', 'Hackathon'], events: [{ title: 'Hackathon 2026', date: 'Mar 20', description: '24-hour build-a-thon. ₹1L in prizes.' }] },
  { id: '2', name: 'E-Cell', category: 'Business', emoji: '🚀', description: 'Nurturing campus entrepreneurs with pitch nights.', memberCount: 90, isRecruiting: false, color: '#f59e0b', tags: ['Startup', 'Business'], events: [{ title: 'Startup Pitch Night', date: 'Mar 28', description: 'Pitch your idea.' }] },
];

export const MOCK_OPPORTUNITIES = [
  { id: '1', type: 'Internship', title: 'Software Engineering Intern', company: 'Google', location: 'Bengaluru (Hybrid)', stipend: '₹80,000/month', deadline: '2026-03-25', eligibility: 'CSE / IT, 3rd Year+, CGPA ≥ 8.0', description: 'Work on Google Search infrastructure.', tags: ['Software', 'FAANG'], color: '#3b82f6', emoji: '💼' },
  { id: '2', type: 'Hackathon', title: 'Smart India Hackathon 2026', company: 'Ministry of Education', location: 'Online + Delhi Finals', stipend: '₹1,00,000 prize', deadline: '2026-04-01', eligibility: 'All branches, all years', description: 'National-level hackathon.', tags: ['Hackathon', 'Government'], color: '#f59e0b', emoji: '⚡' },
];

export const MOCK_MENTORS = [
  { id: '1', name: 'Sneha Gupta', year: 4, branch: 'Computer Science', company: 'Google (SWE)', skills: ['DSA', 'System Design'], bio: "Placed at Google. I'll help you crack FAANG.", gpa: 9.4, rating: 5.0, sessionCount: 38, availability: 'Sat–Sun, 10am–12pm', areasOfHelp: ['Placements', 'Projects'], color: '#22c55e', avatar: 'S', isActive: true },
  { id: '2', name: 'Arjun Mehta', year: 4, branch: 'Computer Science', company: 'Microsoft (SDE)', skills: ['Go', 'Docker'], bio: 'SDE at Microsoft. Backend engineering.', gpa: 8.9, rating: 4.8, sessionCount: 19, availability: 'Weekdays after 7pm', areasOfHelp: ['Placements'], color: '#3b82f6', avatar: 'A', isActive: true },
];

export const MOCK_ACADEMICS = {
  studentId: '1',
  cgpa: 8.9,
  currentSemester: 5,
  attendance: {
    overall: 87,
    subjects: [
      { name: 'Data Structures & Algo', percent: 92 },
      { name: 'Database Management', percent: 88 },
      { name: 'Computer Networks', percent: 80 },
      { name: 'Operating Systems', percent: 75 },
      { name: 'Software Engineering', percent: 90 },
    ],
  },
  semesterResults: [
    { semester: 1, sgpa: 8.5, subjects: [{ name: 'Engineering Mathematics I', marks: 82, grade: 'A+' }] },
    { semester: 2, sgpa: 8.7, subjects: [{ name: 'Data Structures', marks: 86, grade: 'O' }] },
    { semester: 3, sgpa: 9.1, subjects: [{ name: 'Algorithms', marks: 90, grade: 'O' }] },
    { semester: 4, sgpa: 8.8, subjects: [{ name: 'Software Engineering', marks: 85, grade: 'O' }] },
  ],
};
