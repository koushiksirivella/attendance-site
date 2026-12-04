import React, { createContext, useContext, useState, useEffect } from 'react';
import type {
  Role,
  Student,
  Period,
  AttendanceRecord,
  Teacher,
  AttendanceStatus,
  ParentCallRecord,
} from '../types';
import {
  INITIAL_STUDENTS,
  PERIODS,
  INITIAL_TEACHERS,
  COLLEGE_CLASSES,
  INITIAL_CONVERSATIONS,
  BRANCHES,
  SECTIONS,
} from '../data/seedData';
import {
  sendWhatsAppMessage,
  sendWhatsAppVoiceNote,
  checkOpenWAHealth,
  formatWhatsAppChatId,
  getOpenWASessions,
} from '../services/openwaService';
import {
  dispatchAlertToN8n,
  checkLocalN8nStatus,
  type N8nAlertPayload,
} from '../services/n8nService';
import {
  speakTeluguMessage,
  speakAttendanceAlert,
  playTelephoneSound,
  TELUGU_CONVERSATION_CHOICES,
} from '../services/voiceCallService';

export interface ActiveBackgroundCall {
  id: string;
  studentId: string;
  studentName: string;
  rollNumber: string;
  className: string;
  periodName: string;
  periodTiming: string;
  parentName: string;
  parentPhone: string;
  status: 'dialing' | 'ringing' | 'speaking' | 'recorded' | 'completed';
  turns: {
    id: string;
    speaker: 'ai' | 'parent';
    teluguText: string;
    englishText: string;
    timestamp: string;
  }[];
}

interface AttendanceContextType {
  role: Role;
  setRole: (role: Role) => void;
  students: Student[];
  teachers: Teacher[];
  periods: Period[];
  classes: typeof COLLEGE_CLASSES;
  branches: typeof BRANCHES;
  sections: string[];
  selectedStudent: Student;
  setSelectedStudent: (student: Student) => void;
  attendanceRecords: AttendanceRecord[];
  absentAlertLogs: any[];
  parentConversations: ParentCallRecord[];
  activeBackgroundCalls: ActiveBackgroundCall[];
  inspectingCall: ActiveBackgroundCall | null;
  setInspectingCall: (call: ActiveBackgroundCall | null) => void;
  activeToast: { title: string; subtitle: string; type: 'alert' | 'success' | 'call' } | null;
  clearToast: () => void;
  isBackendConnected: boolean;
  n8nConfig: { webhookUrl: string; autoTriggerN8n: boolean; isOnline: boolean };
  setN8nConfig: React.Dispatch<React.SetStateAction<{ webhookUrl: string; autoTriggerN8n: boolean; isOnline: boolean }>>;
  activeCall: any;
  callQueue: any[];
  startTeluguCall: (student: Student, periodName?: string, periodTiming?: string, customClass?: string) => void;
  endTeluguCall: (skipQueue?: boolean) => void;
  answerCallAsParent: (choice: any) => void;
  sendCustomParentMessage: (teluguText: string, englishText: string) => void;
  addStudent: (student: Omit<Student, 'id'>) => void;
  deleteStudent: (id: string) => void;
  testN8nConnection: () => Promise<boolean>;
  manualTriggerN8n: (log: any) => Promise<boolean>;

  // Call Option Toggle: User requested option for whether it needs to call or not
  shouldCallParent: boolean;
  setShouldCallParent: (val: boolean) => void;

  // Voice Talking Feature Settings & Controls
  voiceSettings: {
    autoSpeak: boolean;
    language: 'en' | 'te';
  };
  setVoiceSettings: React.Dispatch<React.SetStateAction<{ autoSpeak: boolean; language: 'en' | 'te' }>>;
  lastSpokenAlert: string | null;
  speakAlertManually: (studentName: string, time?: string, lang?: 'en' | 'te') => void;

  // Instant Absent action (Calls OpenWA WhatsApp + n8n automation + optional AI voice call)
  markStudentAbsentInstantly: (
    student: Student,
    periodId: string,
    periodName: string,
    periodTiming: string,
    className: string,
    subjectName?: string,
    actionType?: string
  ) => Promise<void>;

  // Edit attendance record
  editAttendanceStatus: (
    studentId: string,
    newStatus: AttendanceStatus,
    details?: {
      date?: string;
      periodName?: string;
      periodTiming?: string;
      className?: string;
      notes?: string;
    }
  ) => Promise<void>;

  // Master Test Phone Override
  masterPhone: string;
  setMasterPhone: (phone: string) => void;
  useMasterPhoneOverride: boolean;
  setUseMasterPhoneOverride: (v: boolean) => void;
  simulateParentCallback: (phone?: string) => Promise<void>;

  // Bulk action: Mark multiple or ALL students absent
  markMultipleStudentsAbsent: (
    studentsToMark: Student[],
    periodId: string,
    periodName: string,
    periodTiming: string,
    className: string
  ) => Promise<void>;

  // Present/Late quick toggles
  markStudentStatus: (
    student: Student,
    periodId: string,
    periodName: string,
    periodTiming: string,
    className: string,
    status: 'present' | 'late'
  ) => void;

  refreshBackendData: () => Promise<void>;
  openwaOnline: boolean;
}

const AttendanceContext = createContext<AttendanceContextType | undefined>(undefined);

export const AttendanceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRole] = useState<Role>('teacher');

  // Load students from localStorage or seed
  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem('smart_attendance_students');
    if (!saved) return INITIAL_STUDENTS;
    try {
      const parsed = JSON.parse(saved);
      const enriched = parsed.map((s: Student) => {
        const found = INITIAL_STUDENTS.find(init => init.name.toLowerCase() === s.name.toLowerCase() || init.id === s.id || init.rollNumber === s.rollNumber);
        if (found) {
          return { ...s, parentPhone: found.parentPhone, parentName: found.parentName, rollNumber: found.rollNumber };
        }
        return s;
      });
      const existingRolls = new Set(enriched.map((s: Student) => s.rollNumber));
      const missing = INITIAL_STUDENTS.filter(s => !existingRolls.has(s.rollNumber));
      return [...enriched, ...missing];
    } catch {
      return INITIAL_STUDENTS;
    }
  });

  const [selectedStudent, setSelectedStudent] = useState<Student>(() => students[0] || INITIAL_STUDENTS[0]);

  // Load attendance records from localStorage
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>(() => {
    const saved = localStorage.getItem('smart_attendance_records');
    return saved ? JSON.parse(saved) : [];
  });

  // Load absent alert logs from localStorage
  const [absentAlertLogs, setAbsentAlertLogs] = useState<any[]>(() => {
    const saved = localStorage.getItem('smart_attendance_alerts');
    return saved ? JSON.parse(saved) : [];
  });

  // Load parent conversations from localStorage
  const [parentConversations, setParentConversations] = useState<ParentCallRecord[]>(() => {
    const saved = localStorage.getItem('smart_attendance_conversations');
    return saved ? JSON.parse(saved) : INITIAL_CONVERSATIONS;
  });

  const [activeBackgroundCalls, setActiveBackgroundCalls] = useState<ActiveBackgroundCall[]>([]);
  const [inspectingCall, setInspectingCall] = useState<ActiveBackgroundCall | null>(null);
  const [activeToast, setActiveToast] = useState<{ title: string; subtitle: string; type: 'alert' | 'success' | 'call' } | null>(null);

  // Status flags
  const [isBackendConnected, setIsBackendConnected] = useState<boolean>(true);
  const [openwaOnline, setOpenwaOnline] = useState<boolean>(true);

  // User requested option: whether it needs to call or not (Default: true)
  const [shouldCallParent, setShouldCallParent] = useState<boolean>(() => {
    const saved = localStorage.getItem('smart_attendance_should_call');
    return saved !== null ? saved === 'true' : true;
  });

  // Voice feature talking configuration
  const [voiceSettings, setVoiceSettings] = useState<{ autoSpeak: boolean; language: 'en' | 'te' }>(() => {
    const saved = localStorage.getItem('smart_attendance_voice_settings');
    return saved ? JSON.parse(saved) : { autoSpeak: true, language: 'en' };
  });
  const [lastSpokenAlert, setLastSpokenAlert] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('smart_attendance_voice_settings', JSON.stringify(voiceSettings));
  }, [voiceSettings]);

  const speakAlertManually = (studentName: string, timeStr?: string, lang?: 'en' | 'te') => {
    const time = timeStr || new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    const targetLang = lang || voiceSettings.language;
    setLastSpokenAlert(`${studentName} (${time})`);
    speakAttendanceAlert(studentName, time, targetLang);
  };

  // n8n configuration targeting the active cloud workflow or local
  const [n8nConfig, setN8nConfig] = useState(() => {
    const saved = localStorage.getItem('smart_attendance_n8n_config');
    return saved
      ? JSON.parse(saved)
      : {
          webhookUrl: 'https://koushiksirivella.app.n8n.cloud/webhook/absent-alert',
          autoTriggerN8n: true,
          isOnline: true,
        };
  });

  const [activeCall, setActiveCall] = useState<any>(null);
  const [callQueue] = useState<any[]>([]);

  // Master Test Phone Override (Defaults to user's test phone)
  const [masterPhone, setMasterPhone] = useState<string>(() => {
    return localStorage.getItem('smart_attendance_master_phone') || '9390472505';
  });
  const [useMasterPhoneOverride, setUseMasterPhoneOverride] = useState<boolean>(false);

  // Sync state to localStorage
  useEffect(() => {
    localStorage.setItem('smart_attendance_students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('smart_attendance_records', JSON.stringify(attendanceRecords));
  }, [attendanceRecords]);

  useEffect(() => {
    localStorage.setItem('smart_attendance_alerts', JSON.stringify(absentAlertLogs));
  }, [absentAlertLogs]);

  useEffect(() => {
    localStorage.setItem('smart_attendance_conversations', JSON.stringify(parentConversations));
  }, [parentConversations]);

  useEffect(() => {
    localStorage.setItem('smart_attendance_should_call', String(shouldCallParent));
  }, [shouldCallParent]);

  useEffect(() => {
    localStorage.setItem('smart_attendance_master_phone', masterPhone);
  }, [masterPhone]);

  useEffect(() => {
    localStorage.setItem('smart_attendance_n8n_config', JSON.stringify(n8nConfig));
  }, [n8nConfig]);

  // Periodic health check of OpenWA Gateway
  const refreshBackendData = async () => {
    try {
      const owa = await checkOpenWAHealth();
      setOpenwaOnline(owa.online);
      setIsBackendConnected(true);
    } catch (_) {
      setOpenwaOnline(false);
    }
  };

  useEffect(() => {
    refreshBackendData();
    const interval = setInterval(refreshBackendData, 10000);
    return () => clearInterval(interval);
  }, []);

  const clearToast = () => setActiveToast(null);

  const addStudent = (studentData: Omit<Student, 'id'>) => {
    const newStudent: Student = { ...studentData, id: `std-${Date.now()}` };
    setStudents(prev => [...prev, newStudent]);
  };

  const deleteStudent = (id: string) => {
    setStudents(prev => prev.filter(s => s.id !== id));
  };

  // Test n8n webhook connection
  const testN8nConnection = async (): Promise<boolean> => {
    try {
      const testRes = await dispatchAlertToN8n(n8nConfig.webhookUrl, {
        studentId: 'test-ping',
        studentName: 'Test Student',
        rollNumber: 'TEST01',
        branch: 'ECE',
        section: 'A',
        gender: 'male',
        date: new Date().toISOString().split('T')[0],
        periodName: 'Test Period',
        periodTiming: '09:00 AM - 10:00 AM',
        parentName: 'Test Parent',
        parentPhone: masterPhone,
        shouldCall: shouldCallParent,
        teluguScript: 'టెస్ట్ మెసేజ్',
        englishScript: 'Test ping',
        smsMessage: 'Test ping',
        source: 'attendance_site',
        timestamp: new Date().toISOString(),
      });
      return testRes.success;
    } catch (_) {
      return false;
    }
  };

  const manualTriggerN8n = async (log: any): Promise<boolean> => {
    try {
      const res = await dispatchAlertToN8n(n8nConfig.webhookUrl, log);
      return res.success;
    } catch (_) {
      return false;
    }
  };

  // Simulate Inbound Parent Callback
  const simulateParentCallback = async (phone?: string) => {
    const targetPhone = phone || masterPhone || '9390472505';
    setActiveToast({
      title: `📞 Inbound Parent Call (+91 ${targetPhone})`,
      subtitle: `College AI Voice Answering in Telugu...`,
      type: 'call',
    });

    const choice = TELUGU_CONVERSATION_CHOICES[0];
    const newConv: ParentCallRecord = {
      id: `call-inbound-${Date.now()}`,
      callTimestamp: new Date().toLocaleString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }),
      studentId: 'demo-student',
      studentName: 'Raj Kumar',
      rollNumber: '24ECE101',
      className: 'ECE - A',
      periodName: 'Morning Session',
      periodTiming: '09:00 AM - 10:00 AM',
      parentName: 'Parent',
      parentPhone: targetPhone,
      durationSeconds: 42,
      status: 'completed',
      reasonCategory: choice.category,
      reasonSummaryTelugu: choice.parentReplyTelugu,
      reasonSummaryEnglish: choice.parentReplyEnglish,
      notes: `Inbound Parent Callback from +91 ${targetPhone}. Verified and recorded.`,
      turns: [
        {
          id: 't1',
          speaker: 'ai',
          teluguText: 'నమస్కారం అండి, MIC కాలేజ్ ఆఫ్ టెక్నాలజీ ఆటోమేటెడ్ హెల్ప్‌డెస్క్. చెప్పండి అండి.',
          englishText: 'Hello, MIC College of Technology Automated Helpdesk. How can we help you?',
          timestamp: 'Just now',
        },
        {
          id: 't2',
          speaker: 'parent',
          teluguText: choice.parentReplyTelugu,
          englishText: choice.parentReplyEnglish,
          timestamp: 'Just now',
        },
        {
          id: 't3',
          speaker: 'ai',
          teluguText: choice.aiResponseTelugu,
          englishText: choice.aiResponseEnglish,
          timestamp: 'Just now',
        },
      ],
    };

    setParentConversations(prev => [newConv, ...prev]);
    speakTeluguMessage(choice.aiResponseTelugu);
  };

  const startTeluguCall = (student: Student, periodName?: string, periodTiming?: string, customClass?: string) => {
    markStudentAbsentInstantly(
      student,
      'p1',
      periodName || 'Period 1 (Morning)',
      periodTiming || '09:00 AM - 10:00 AM',
      customClass || `${student.branch} ${student.section}`
    );
  };

  const endTeluguCall = () => setActiveCall(null);
  const answerCallAsParent = () => {};
  const sendCustomParentMessage = () => {};

  // -------------------------------------------------------------
  // SIMULATE BACKGROUND AI TELEPHONY (Autonomous Call Lifecycle)
  // -------------------------------------------------------------
  const launchBackgroundAiCall = (
    student: Student,
    periodName: string,
    periodTiming: string,
    className: string,
    targetPhone: string,
    teluguGreeting: string
  ) => {
    const callId = `call-${Date.now()}-${student.id}`;
    const initialCall: ActiveBackgroundCall = {
      id: callId,
      studentId: student.id,
      studentName: student.name,
      rollNumber: student.rollNumber,
      className,
      periodName,
      periodTiming,
      parentName: student.parentName,
      parentPhone: targetPhone,
      status: 'dialing',
      turns: [
        {
          id: 'turn-1',
          speaker: 'ai',
          teluguText: teluguGreeting,
          englishText: `Hello, calling from MIC College of Technology. Your ward ${student.name} (${student.rollNumber}) is absent today. Could you please state the reason?`,
          timestamp: new Date().toLocaleTimeString(),
        },
      ],
    };

    // Add to active calls
    setActiveBackgroundCalls(prev => [initialCall, ...prev.filter(c => c.studentId !== student.id)]);

    // Play subtle telephone dial sound in browser
    playTelephoneSound('dial');

    // Stage 1: Dialing -> Ringing after 1.8s
    setTimeout(() => {
      setActiveBackgroundCalls(prev =>
        prev.map(c => (c.id === callId ? { ...c, status: 'ringing' } : c))
      );
      const stopRing = playTelephoneSound('ring');

      // Stage 2: Ringing -> Speaking after 3s
      setTimeout(() => {
        stopRing();
        setActiveBackgroundCalls(prev =>
          prev.map(c => (c.id === callId ? { ...c, status: 'speaking' } : c))
        );

        // Speak the Telugu message through speaker
        speakTeluguMessage(teluguGreeting, () => {
          // Stage 3: Speaking -> Recorded (Parent responds)
          const choice = TELUGU_CONVERSATION_CHOICES[Math.floor(Math.random() * 3)];
          const parentTurn = {
            id: 'turn-2',
            speaker: 'parent' as const,
            teluguText: choice.parentReplyTelugu,
            englishText: choice.parentReplyEnglish,
            timestamp: new Date().toLocaleTimeString(),
          };
          const aiCloseTurn = {
            id: 'turn-3',
            speaker: 'ai' as const,
            teluguText: choice.aiResponseTelugu,
            englishText: choice.aiResponseEnglish,
            timestamp: new Date().toLocaleTimeString(),
          };

          setActiveBackgroundCalls(prev =>
            prev.map(c =>
              c.id === callId
                ? {
                    ...c,
                    status: 'recorded',
                    turns: [...c.turns, parentTurn, aiCloseTurn],
                  }
                : c
            )
          );

          // Save completed record in conversations
          const finishedRecord: ParentCallRecord = {
            id: callId,
            callTimestamp: new Date().toLocaleString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }),
            studentId: student.id,
            studentName: student.name,
            rollNumber: student.rollNumber,
            className,
            periodName,
            periodTiming,
            parentName: student.parentName,
            parentPhone: targetPhone,
            durationSeconds: 38,
            status: 'completed',
            turns: [initialCall.turns[0], parentTurn, aiCloseTurn],
            reasonCategory: choice.category,
            reasonSummaryTelugu: choice.parentReplyTelugu,
            reasonSummaryEnglish: choice.parentReplyEnglish,
            notes: `Autonomous AI Call to +91 ${targetPhone}. Verified absence reason logged.`,
          };

          setParentConversations(prev => [finishedRecord, ...prev]);

          // Close active call after 4s
          setTimeout(() => {
            setActiveBackgroundCalls(prev => prev.filter(c => c.id !== callId));
          }, 4000);
        });
      }, 3000);
    }, 1800);
  };

  // -------------------------------------------------------------
  // MARK STUDENT ABSENT (Immediate WhatsApp + n8n + AI Call)
  // -------------------------------------------------------------
  const markStudentAbsentInstantly = async (
    student: Student,
    periodId: string,
    periodName: string,
    periodTiming: string,
    className: string,
    subjectName: string = 'Regular Academic Class',
    actionType: string = 'MARKED_ABSENT'
  ) => {
    const today = new Date().toISOString().split('T')[0];
    const targetPhone = student.parentPhone || (useMasterPhoneOverride && masterPhone ? masterPhone : '');
    const isFemale = student.gender === 'female';
    const teluguRelation = isFemale ? 'అమ్మాయి' : 'అబ్బాయి';
    const currentTime = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

    // 1. Required user message format: "This person was absent today at this time"
    const requiredPhrase = "This person was absent today at this time";
    let whatsappMessage = `⚠️ ATTENDANCE NOTIFICATION ⚠️\n\n${requiredPhrase}\n\n👤 Student: ${student.name} (${student.rollNumber})\n🏫 College: MIC College of Technology\n🏫 Class: ${className}\n📅 Date: ${today}\n⏰ Time: ${currentTime}\n📌 Status: ABSENT (${actionType})\n\n_MIC College of Technology - Smart Attendance Automation_`;
    const teluguSpeech = `నమస్కారం అండి, మేము MIC కాలేజ్ ఆఫ్ టెక్నాలజీ నుండి మాట్లాడుతున్నాము. ఈరోజు మీ ${teluguRelation} ${student.name} (${student.rollNumber}) సమయం ${currentTime} కి హాజరుకాలేదు.`;

    // 2. Optimistically update local attendance record
    const newRecord: AttendanceRecord = {
      id: `att-${Date.now()}-${student.id}`,
      date: today,
      periodId,
      periodNumber: 1,
      periodName,
      periodTiming,
      branch: student.branch,
      section: student.section,
      subjectName,
      markedByTeacherId: 'fac-01',
      markedByTeacherName: 'Faculty',
      studentId: student.id,
      studentName: student.name,
      rollNumber: student.rollNumber,
      parentPhone: targetPhone,
      status: 'absent',
      timestamp: new Date().toISOString(),
    };

    setAttendanceRecords(prev => {
      const filtered = prev.filter(
        rec => !(rec.date === today && rec.periodId === periodId && rec.studentId === student.id)
      );
      return [newRecord, ...filtered];
    });

    // 3. Trigger n8n Automation Webhook in background/live
    let n8nRes: any = null;
    if (n8nConfig.autoTriggerN8n && n8nConfig.webhookUrl) {
      const n8nPayload: N8nAlertPayload = {
        studentId: student.id,
        studentName: student.name,
        rollNumber: student.rollNumber,
        branch: student.branch,
        section: student.section,
        className,
        gender: student.gender,
        date: today,
        time: currentTime,
        periodName,
        periodTiming,
        parentName: student.parentName,
        parentPhone: targetPhone,
        shouldCall: shouldCallParent,
        enableVoice: true,
        actionType,
        teluguScript: teluguSpeech,
        englishScript: `Attention: This person, ${student.name}, was absent today at this time, ${currentTime}.`,
        smsMessage: whatsappMessage,
        source: 'attendance_site',
        timestamp: new Date().toISOString(),
      };
      try {
        n8nRes = await dispatchAlertToN8n(n8nConfig.webhookUrl, n8nPayload);
        if (n8nRes?.whatsappMessage) {
          whatsappMessage = n8nRes.whatsappMessage;
        }
      } catch (err: any) {
        console.warn('n8n dispatch notification:', err);
      }
    }

    // 4. Dispatch to local WhatsApp OpenWA API (Port 2785)
    let waResultStatus = 'dispatched';
    try {
      const waRes = await sendWhatsAppMessage(targetPhone, whatsappMessage);
      if (waRes?.success) {
        waResultStatus = 'sent';
      }
      // Also send Telugu Audio Voice Note (PTT) directly to WhatsApp
      sendWhatsAppVoiceNote(targetPhone, teluguSpeech).catch(err => console.warn('Voice note send error:', err));
    } catch (e: any) {
      console.warn('OpenWA dispatch:', e);
    }

    // 5. TALK THROUGH VOICE:
    // Browser speaks aloud using Web Speech Synthesis
    if (voiceSettings.autoSpeak) {
      setLastSpokenAlert(`${student.name} (${currentTime})`);
      speakAttendanceAlert(student.name, currentTime, voiceSettings.language);
    }

    // 6. Record in absentAlertLogs (persists in localStorage)
    const newAlertLog = {
      id: `alert-${Date.now()}-${student.id}`,
      timestamp: new Date().toLocaleString(),
      studentId: student.id,
      studentName: student.name,
      rollNumber: student.rollNumber,
      branch: student.branch,
      section: student.section,
      periodName,
      periodTiming,
      parentPhone: targetPhone,
      smsStatus: 'sent',
      smsMessage: whatsappMessage,
      whatsappStatus: waResultStatus,
      callStatus: shouldCallParent ? 'calling' : 'skipped',
      shouldCall: shouldCallParent,
      actionType,
      voiceSpoken: voiceSettings.autoSpeak,
      voicePrompt: n8nRes?.voicePrompt || `Attendance Alert: This person, ${student.name}, was absent today at this time, ${currentTime}.`,
      teluguVoiceScript: teluguSpeech,
      waLink: `https://wa.me/${formatWhatsAppChatId(targetPhone).replace('@c.us', '')}?text=${encodeURIComponent(whatsappMessage)}`,
    };

    setAbsentAlertLogs(prev => [newAlertLog, ...prev]);

    // 7. Toast notification
    setActiveToast({
      title: `Absent Marked: ${student.name} (${student.rollNumber})`,
      subtitle: `n8n Webhook • WhatsApp dispatched to +91 ${targetPhone} • Voice speaking alert!`,
      type: 'call',
    });

    // 8. Background AI Phone Call (if option ON)
    if (shouldCallParent) {
      launchBackgroundAiCall(
        student,
        periodName,
        periodTiming,
        className,
        targetPhone,
        teluguSpeech
      );
    }
  };

  // -------------------------------------------------------------
  // EDIT ATTENDANCE STATUS (Triggers n8n + WhatsApp if absent)
  // -------------------------------------------------------------
  const editAttendanceStatus = async (
    studentId: string,
    newStatus: AttendanceStatus,
    details?: {
      date?: string;
      periodName?: string;
      periodTiming?: string;
      className?: string;
      notes?: string;
    }
  ) => {
    const student = students.find(s => s.id === studentId);
    if (!student) return;

    if (newStatus === 'absent') {
      await markStudentAbsentInstantly(
        student,
        'p1',
        details?.periodName || 'Period 1 (Morning)',
        details?.periodTiming || '09:00 AM - 10:00 AM',
        details?.className || `${student.branch} ${student.section}`,
        'Regular Academic Class (Edited)',
        'EDITED_TO_ABSENT'
      );
    } else {
      markStudentStatus(
        student,
        'p1',
        details?.periodName || 'Period 1 (Morning)',
        details?.periodTiming || '09:00 AM - 10:00 AM',
        details?.className || `${student.branch} ${student.section}`,
        newStatus as 'present' | 'late'
      );
    }
  };

  // -------------------------------------------------------------
  // MARK ALL STUDENTS ABSENT (Batch WhatsApp & Calls)
  // -------------------------------------------------------------
  const markMultipleStudentsAbsent = async (
    studentsToMark: Student[],
    periodId: string,
    periodName: string,
    periodTiming: string,
    className: string
  ) => {
    if (studentsToMark.length === 0) return;

    for (const st of studentsToMark) {
      await markStudentAbsentInstantly(st, periodId, periodName, periodTiming, className);
    }
  };

  // Quick toggle Present or Late
  const markStudentStatus = (
    student: Student,
    periodId: string,
    periodName: string,
    periodTiming: string,
    className: string,
    status: 'present' | 'late'
  ) => {
    const today = new Date().toISOString().split('T')[0];

    const newRecord: AttendanceRecord = {
      id: `att-${Date.now()}-${student.id}`,
      date: today,
      periodId,
      periodNumber: 1,
      periodName,
      periodTiming,
      branch: student.branch,
      section: student.section,
      subjectName: 'Regular Session',
      markedByTeacherId: 'fac-01',
      markedByTeacherName: 'Faculty',
      studentId: student.id,
      studentName: student.name,
      rollNumber: student.rollNumber,
      parentPhone: student.parentPhone,
      status,
      timestamp: new Date().toISOString(),
    };

    setAttendanceRecords(prev => {
      const filtered = prev.filter(
        rec => !(rec.date === today && rec.periodId === periodId && rec.studentId === student.id)
      );
      return [newRecord, ...filtered];
    });
  };

  return (
    <AttendanceContext.Provider
      value={{
        role,
        setRole,
        students,
        teachers: INITIAL_TEACHERS,
        periods: PERIODS,
        classes: COLLEGE_CLASSES,
        branches: BRANCHES,
        sections: SECTIONS,
        selectedStudent,
        setSelectedStudent,
        attendanceRecords,
        absentAlertLogs,
        parentConversations,
        activeBackgroundCalls,
        inspectingCall,
        setInspectingCall,
        activeToast,
        clearToast,
        isBackendConnected,
        n8nConfig,
        setN8nConfig,
        activeCall,
        callQueue,
        startTeluguCall,
        endTeluguCall,
        answerCallAsParent,
        sendCustomParentMessage,
        addStudent,
        deleteStudent,
        testN8nConnection,
        manualTriggerN8n,
        markStudentAbsentInstantly,
        editAttendanceStatus,
        markMultipleStudentsAbsent,
        markStudentStatus,
        refreshBackendData,
        masterPhone,
        setMasterPhone,
        useMasterPhoneOverride,
        setUseMasterPhoneOverride,
        simulateParentCallback,
        shouldCallParent,
        setShouldCallParent,
        voiceSettings,
        setVoiceSettings,
        lastSpokenAlert,
        speakAlertManually,
        openwaOnline,
      }}
    >
      {children}
    </AttendanceContext.Provider>
  );
};

export const useAttendance = () => {
  const context = useContext(AttendanceContext);
  if (!context) {
    throw new Error('useAttendance must be used within an AttendanceProvider');
  }
  return context;
};
