// backend/src/models/index.ts
import mongoose, { Schema, Document } from 'mongoose';

// ── User ──────────────────────────────────────────────────
export interface IUser extends Document {
  uid?: string;
  name: string;
  email: string;
  password?: string;
  branch: string;
  year: number;
  semester: number;
  rollNo: string;
  cgpa: number;
  skills: string[];
  bio: string;
  location: string;
  connections: string[];
}

const UserSchema = new Schema<IUser>({
  uid: { type: String, unique: true, index: true, sparse: true },
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String },
  branch: { type: String, default: 'CSE' },
  year: { type: Number, default: 1 },
  semester: { type: Number, default: 1 },
  rollNo: String,
  cgpa: { type: Number, default: 0 },
  skills: [String],
  bio: String,
  location: String,
  connections: [String],
}, { timestamps: true });

export const User = mongoose.model<IUser>('User', UserSchema);

// ── Club ──────────────────────────────────────────────────
const ClubSchema = new Schema({
  name: String,
  category: { type: String, enum: ['Technical', 'Business', 'Cultural', 'Sports'] },
  emoji: String,
  description: String,
  memberCount: { type: Number, default: 0 },
  isRecruiting: { type: Boolean, default: false },
  color: String,
  tags: [String],
  events: [{ title: String, date: String, description: String }],
  members: [String],
}, { timestamps: true });

export const Club = mongoose.model('Club', ClubSchema);

// ── Opportunity ───────────────────────────────────────────
const OpportunitySchema = new Schema({
  type: { type: String, enum: ['Internship', 'Hackathon', 'Workshop', 'Competition'] },
  title: String,
  company: String,
  location: String,
  stipend: String,
  deadline: Date,
  eligibility: String,
  description: String,
  tags: [String],
  color: String,
  emoji: String,
  applyLink: String,
  applicants: [String],
}, { timestamps: true });

export const Opportunity = mongoose.model('Opportunity', OpportunitySchema);

// ── Mentor ────────────────────────────────────────────────
const MentorSchema = new Schema({
  userId: String,
  name: String,
  year: Number,
  branch: String,
  company: String,
  skills: [String],
  bio: String,
  gpa: Number,
  rating: Number,
  sessionCount: { type: Number, default: 0 },
  availability: String,
  areasOfHelp: [String],
  color: String,
  avatar: String,
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

export const Mentor = mongoose.model('Mentor', MentorSchema);

// ── Revaluation ───────────────────────────────────────────
const RevaluationSchema = new Schema({
  studentId: { type: String, required: true, index: true },
  subject: { type: String, required: true },
  semester: { type: Number, required: true },
  currentMarks: { type: Number, required: true },
  reason: { type: String, required: true },
  status: { type: String, enum: ['Under Review', 'Approved', 'Rejected'], default: 'Under Review' },
  paymentStatus: { type: String, enum: ['Pending', 'Completed', 'Failed'], default: 'Pending' },
  razorpayOrderId: String,
  razorpayPaymentId: String,
  razorpaySignature: String,
  amount: Number,
}, { timestamps: true });

export const Revaluation = mongoose.model('Revaluation', RevaluationSchema);

// ── Academics ─────────────────────────────────────────────
const AcademicsSchema = new Schema({
  studentId: { type: String, required: true, unique: true },
  cgpa: Number,
  currentSemester: Number,
  attendance: { overall: Number, subjects: [{ name: String, percent: Number }] },
  semesterResults: [{
    semester: Number,
    sgpa: Number,
    subjects: [{ name: String, marks: Number, grade: String }],
  }],
}, { timestamps: true });

export const Academics = mongoose.model('Academics', AcademicsSchema);
