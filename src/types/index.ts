export type Role = 'teacher' | 'admin' | 'student';

export interface Student {
  id: string;
  rollNumber: string;
  name: string;
  branch: string;
  section: string;
  parentName: string;
  parentPhone: string;
  parentEmail?: string;
  gender: 'male' | 'female';
  semester: number;
  profileImage?: string;
}

export interface Period {
  id: string;
  periodNumber: number;
  name: string;
  type: 'morning' | 'afternoon';
  startTime: string; // "09:00 AM"
  endTime: string;   // "10:00 AM"
  isBreak?: boolean;
}

export interface ClassSubject {
  id: string;
  branch: string;
  section: string;
  subjectCode: string;
  subjectName: string;
  teacherId: string;
  teacherName: string;
}

export type AttendanceStatus = 'present' | 'absent' | 'late' | 'excused';

export interface AttendanceRecord {
  id: string;
  date: string;              // "YYYY-MM-DD"
  periodId: string;
  periodNumber: number;
  periodName: string;
  periodTiming: string;
  branch: string;
  section: string;
  subjectName: string;
  markedByTeacherId: string;
  markedByTeacherName: string;
  studentId: string;
  studentName: string;
  rollNumber: string;
  parentPhone: string;
  status: AttendanceStatus;
  timestamp: string;
}

export interface AbsentAlertLog {
  id: string;
  timestamp: string;
  studentId: string;
  studentName: string;
  rollNumber: string;
  branch: string;
  section: string;
  periodName: string;
  periodTiming: string;
  parentPhone: string;
  smsStatus: 'sent' | 'pending' | 'failed';
  smsMessage: string;
  callStatus: 'completed' | 'calling' | 'in_progress' | 'failed' | 'simulated';
  teluguVoiceScript: string;
  teluguVoiceAudioUrl?: string;
  parentReasonGiven?: string;
  durationSeconds?: number;
}

export interface ConversationTurn {
  id: string;
  speaker: 'ai' | 'parent';
  teluguText: string;
  englishText: string;
  timestamp: string;
}

export interface ParentCallRecord {
  id: string;
  callTimestamp: string;
  studentId: string;
  studentName: string;
  rollNumber: string;
  className: string; // e.g. "BCA", "ECE A"
  periodName: string;
  periodTiming: string;
  parentName: string;
  parentPhone: string;
  durationSeconds: number;
  status: 'completed' | 'escalated' | 'missed';
  turns: ConversationTurn[];
  reasonCategory: 'health' | 'function' | 'transit' | 'emergency' | 'other';
  reasonSummaryTelugu: string;
  reasonSummaryEnglish: string;
  notes?: string;
}

export interface Teacher {
  id: string;
  name: string;
  email: string;
  employeeId: string;
  department: string;
  assignedClasses: { branch: string; section: string; subject: string }[];
}
