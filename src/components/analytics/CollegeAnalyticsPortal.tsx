import React, { useState } from 'react';
import {
  AlertTriangle,
  Award,
  BarChart3,
  CheckCircle2,
  Download,
  FileCheck,
  Printer,
  Send,
  ShieldCheck,
  TrendingUp,
  Users,
} from 'lucide-react';

interface DefaulterStudent {
  name: string;
  rollNumber: string;
  branch: string;
  section: string;
  parentPhone: string;
  percentage: number;
  classesAttended: number;
  totalClasses: number;
  status: 'At Risk (<75%)' | 'Severe Warning (<65%)';
}

export const CollegeAnalyticsPortal: React.FC = () => {
  const [warningSentRolls, setWarningSentRolls] = useState<Set<string>>(new Set());
  const [showCertificate, setShowCertificate] = useState(false);

  const defaulters: DefaulterStudent[] = [
    {
      name: 'Reddy Prasad',
      rollNumber: '24ECE103',
      branch: 'ECE',
      section: 'A',
      parentPhone: '9849234567',
      percentage: 71,
      classesAttended: 32,
      totalClasses: 45,
      status: 'At Risk (<75%)',
    },
    {
      name: 'Dev Kumar',
      rollNumber: '24ECE105',
      branch: 'ECE',
      section: 'A',
      parentPhone: '9866456789',
      percentage: 69,
      classesAttended: 31,
      totalClasses: 45,
      status: 'At Risk (<75%)',
    },
    {
      name: 'Tarun Varma',
      rollNumber: '24ECE203',
      branch: 'ECE',
      section: 'B',
      parentPhone: '9490223399',
      percentage: 64,
      classesAttended: 29,
      totalClasses: 45,
      status: 'Severe Warning (<65%)',
    },
    {
      name: 'Manoj Kumar',
      rollNumber: '24BCA105',
      branch: 'BCA',
      section: 'A',
      parentPhone: '9848055667',
      percentage: 72,
      classesAttended: 31,
      totalClasses: 43,
      status: 'At Risk (<75%)',
    },
  ];

  const handleSendWarning = (roll: string) => {
    setWarningSentRolls(prev => new Set([...prev, roll]));
  };

  return (
    <div className="attendance-page">
      
      {/* Verix Header */}
      <div className="attendance-header">
        <div>
          <div className="attendance-kicker">Academic Reports & Compliance</div>
          <h1 className="attendance-title">75% Attendance Defaulters Radar</h1>
          <p className="attendance-subtitle">
            Autonomous tracking of students falling below mandatory 75% AICTE semester exam requirements.
          </p>
        </div>

        <div className="selection-actions">
          <button
            onClick={() => setShowCertificate(true)}
            className="primary-button"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
          >
            <Award className="w-4 h-4 text-white" />
            <span>Generate Official Certificate</span>
          </button>
        </div>
      </div>

      {/* College Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-sm">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Overall Campus Average</span>
          <p className="text-2xl font-bold text-slate-900 mt-1">88.4%</p>
          <span className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1 mt-0.5">
            <TrendingUp className="w-3.5 h-3.5" /> +2.1% from last semester
          </span>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-sm">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Active Students</span>
          <p className="text-2xl font-bold text-slate-900 mt-1">22 Enrolled</p>
          <span className="text-[11px] text-slate-500 mt-0.5 block">7 Active Sections</span>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-sm">
          <span className="text-xs font-semibold text-amber-600 uppercase tracking-wider">Below 75% (At Risk)</span>
          <p className="text-2xl font-bold text-amber-600 mt-1">4 Students</p>
          <span className="text-[11px] text-amber-700 mt-0.5 block">Requires parent counseling</span>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-sm">
          <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider">AI Calls Dispatched</span>
          <p className="text-2xl font-bold text-blue-600 mt-1">100% Automated</p>
          <span className="text-[11px] text-emerald-600 font-semibold mt-0.5 block">Zero manual faculty calls</span>
        </div>
      </div>

      {/* Defaulter Table (<75% Risk Radar) */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
        
        <div className="p-4 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            <h3 className="font-bold text-slate-900 text-sm">
              Exam Hall Ticket Ineligibility Watchlist (&lt; 75% Attendance)
            </h3>
          </div>
          <span className="text-xs text-slate-500">Semester 4 (Academic Year 2026-27)</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold uppercase text-[11px]">
                <th className="py-3 px-4 sm:px-6">Roll No</th>
                <th className="py-3 px-4">Student Name</th>
                <th className="py-3 px-4">Class</th>
                <th className="py-3 px-4">Classes Attended</th>
                <th className="py-3 px-4">Attendance Rate</th>
                <th className="py-3 px-4">Exam Status</th>
                <th className="py-3 px-4 text-right sm:pr-6">Parent Shortfall Alert</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {defaulters.map(student => {
                const isSent = warningSentRolls.has(student.rollNumber);

                return (
                  <tr key={student.rollNumber} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3.5 px-4 sm:px-6 font-mono font-bold text-slate-700">{student.rollNumber}</td>
                    
                    <td className="py-3.5 px-4 font-bold text-slate-900">{student.name}</td>

                    <td className="py-3.5 px-4 text-slate-600">{student.branch}-{student.section}</td>

                    <td className="py-3.5 px-4 font-mono text-slate-700">
                      {student.classesAttended} / {student.totalClasses} classes
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-rose-600 font-mono text-xs">{student.percentage}%</span>
                        <div className="w-16 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                          <div
                            className="h-full bg-rose-500 rounded-full"
                            style={{ width: `${student.percentage}%` }}
                          />
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                        student.percentage < 65
                          ? 'bg-rose-50 text-rose-700 border-rose-200'
                          : 'bg-amber-50 text-amber-700 border-amber-200'
                      }`}>
                        {student.status}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-right sm:pr-6">
                      <button
                        onClick={() => handleSendWarning(student.rollNumber)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 ml-auto transition-all cursor-pointer ${
                          isSent
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200'
                        }`}
                      >
                        {isSent ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                            <span>Warning Sent</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-3.5 h-3.5" />
                            <span>Send 75% Notice to +91 {student.parentPhone}</span>
                          </>
                        )}
                      </button>
                    </td>

                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

      </div>

      {/* Official AICTE Certificate Modal */}
      {showCertificate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 animate-in fade-in">
          <div className="bg-white rounded-3xl border border-slate-200 p-8 max-w-2xl w-full shadow-2xl text-slate-800 space-y-6">
            
            <div className="text-center border-b border-slate-200 pb-5 space-y-1">
              <span className="text-[11px] font-bold text-blue-600 tracking-wider uppercase">
                AICTE & University Approved Autonomous Examination Board
              </span>
              <h3 className="text-xl font-black text-slate-900 tracking-tight">
                OFFICIAL ATTENDANCE ELIGIBILITY CERTIFICATE
              </h3>
              <p className="text-xs text-slate-500">Academic Semester 4 • Examination Year 2026-27</p>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs space-y-2 leading-relaxed">
              <p>This is to certify that student <strong>Raj Kumar</strong> (Roll No: <strong>24ECE101</strong>) of class <strong>Electronics & Communication Engineering (Section A)</strong> has achieved an overall attendance of <strong>88.4%</strong>.</p>
              <p>The student satisfies the statutory minimum requirement of 75% mandatory attendance and is hereby declared <strong>ELIGIBLE</strong> to appear for the End Semester Autonomous Examinations.</p>
            </div>

            <div className="flex items-center justify-between text-xs pt-4 border-t border-slate-100">
              <div>
                <p className="font-bold text-slate-900">Dean of Academics</p>
                <p className="text-slate-400 text-[11px]">Autonomous College Campus</p>
              </div>

              <div className="text-right">
                <span className="px-2.5 py-1 rounded bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold">
                  VERIFIED & SEALED
                </span>
                <p className="text-[10px] text-slate-400 mt-1">Generated: {new Date().toLocaleDateString()}</p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                onClick={() => setShowCertificate(false)}
                className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 text-xs font-semibold cursor-pointer"
              >
                Close
              </button>
              <button
                onClick={() => window.print()}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Certificate</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
