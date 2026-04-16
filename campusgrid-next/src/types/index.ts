// types/index.ts

export interface User {
  id: string;
  uid: string;
  name: string;
  email: string;
  branch: string;
  year: number;
  semester: number;
  rollNo: string;
  cgpa: number;
  avatar?: string;
  skills: string[];
  bio?: string;
  location?: string;
  connections: string[];
  createdAt: Date;
}

export interface Student {
  id: string;
  name: string;
  branch: string;
  year: string;
  cgpa: number;
  location: string;
  bio: string;
  skills: string[];
  avatar: string;
  color: string;
  open: boolean;
  connections: number;
}

export interface Club {
  id: string;
  name: string;
  category: 'Technical' | 'Business' | 'Cultural' | 'Sports';
  emoji: string;
  description: string;
  memberCount: number;
  isRecruiting: boolean;
  color: string;
  tags: string[];
  events: ClubEvent[];
}

export interface ClubEvent {
  title: string;
  date: string;
  description: string;
}

export interface Opportunity {
  id: string;
  type: 'Internship' | 'Hackathon' | 'Workshop' | 'Competition';
  title: string;
  company: string;
  location: string;
  stipend: string;
  deadline: string;
  eligibility: string;
  description: string;
  tags: string[];
  color: string;
  emoji: string;
  applyLink?: string;
}

export interface Mentor {
  id: string;
  name: string;
  year: number;
  branch: string;
  company: string;
  skills: string[];
  bio: string;
  gpa: number;
  rating: string;
  sessionCount: number;
  availability: string;
  areasOfHelp: string[];
  color: string;
  avatar: string;
  isActive: boolean;
}

export interface RevaluationRequest {
  id: string;
  studentId: string;
  subject: string;
  semester: number;
  currentMarks: number;
  reason: string;
  status: 'Under Review' | 'Approved' | 'Rejected';
  submittedAt: Date;
}

export interface Subject {
  name: string;
  midSem: number;
  assignment: number;
  grade: string;
  attendance: number;
}

export interface SemesterResult {
  semester: number;
  sgpa: number;
  subjects: SemesterSubject[];
}

export interface SemesterSubject {
  name: string;
  marks: number;
  grade: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp?: Date;
}

export interface Notification {
  id: string;
  message: string;
  time: string;
  read: boolean;
  type: 'club' | 'opportunity' | 'mentor' | 'academic' | 'system';
}
