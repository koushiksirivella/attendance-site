import { useState } from 'react';
import { useAttendance } from '../../context/AttendanceContext';
import {
  Clock,
  CheckCircle2,
  AlertCircle,
  PhoneCall,
  Volume2,
  FileText,
  ShieldCheck,
  Send,
} from 'lucide-react';

export const StudentPortal: React.FC = () => {
  const {
    students,
    selectedStudent,
    setSelectedStudent,
    periods,
    attendanceRecords,
    absentAlertLogs,
    startTeluguCall,
  } = useAttendance();

  const [leaveReason, setLeaveReason] = useState('');
  const [leaveDate, setLeaveDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [leaveSubmitted, setLeaveSubmitted] = useState(false);

  // Filter logs for this student
  const studentAlerts = absentAlertLogs.filter(
    a => a.studentId === selectedStudent.id || a.rollNumber === selectedStudent.rollNumber
  );

  const studentRecords = attendanceRecords.filter(
    r => r.studentId === selectedStudent.id || r.rollNumber === selectedStudent.rollNumber
  );

  const handleApplyLeave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leaveReason) return;
    setLeaveSubmitted(true);
    setTimeout(() => {
      setLeaveSubmitted(false);
      setLeaveReason('');
    }, 4000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in duration-300">
      
      {/* Student Switcher & Profile Card */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-slate-800">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center font-bold text-2xl text-white shadow-lg shadow-indigo-500/25 shrink-0">
              {selectedStudent.name.charAt(0)}
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-bold">{selectedStudent.name}</h2>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-500/30 text-indigo-200 border border-indigo-400/30">
                  {selectedStudent.branch}-{selectedStudent.section}
                </span>
              </div>

              <p className="text-xs text-indigo-300 font-mono mt-1">
                Roll No: <span className="font-bold text-white">{selectedStudent.rollNumber}</span> • Semester {selectedStudent.semester}
              </p>

              <p className="text-xs text-slate-400 mt-1">
                Parent: <strong className="text-slate-200">{selectedStudent.parentName}</strong> • Phone: <strong className="text-indigo-300 font-mono">+91 {selectedStudent.parentPhone}</strong>
              </p>
            </div>
          </div>

          {/* Quick Student Switcher for Testing */}
          <div className="bg-slate-800/80 p-4 rounded-2xl border border-slate-700 space-y-2 text-xs">
            <label className="text-slate-400 font-medium block">Switch Student (Parent View):</label>
            <select
              value={selectedStudent.id}
              onChange={(e) => {
                const s = students.find(item => item.id === e.target.value);
                if (s) setSelectedStudent(s);
              }}
              className="px-3 py-2 bg-slate-900 border border-slate-600 rounded-xl text-white font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs w-full"
            >
              {students.map(s => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.rollNumber}) - {s.branch} {s.section}
                </option>
              ))}
            </select>
          </div>

        </div>

        {/* Attendance Percentage Meter */}
        <div className="mt-8 pt-6 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-400">Current Semester Attendance</p>
              <h4 className="text-2xl font-black text-emerald-400 mt-0.5">85.4%</h4>
            </div>
            <div className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> Eligible for Exams
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
            <p className="text-xs text-slate-400">University Detention Cutoff</p>
            <h4 className="text-2xl font-black text-slate-200 mt-0.5">75.0%</h4>
            <p className="text-[11px] text-slate-400">Minimum required without condonation</p>
          </div>

          <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
            <p className="text-xs text-slate-400">Alerts Sent to Parent (+91 {selectedStudent.parentPhone})</p>
            <h4 className="text-2xl font-black text-indigo-400 mt-0.5">{studentAlerts.length} Alerts</h4>
            <p className="text-[11px] text-slate-400">Via SMS & Telugu AI Voice Call</p>
          </div>
        </div>
      </div>

      {/* Main 2 Column Grid: Today's Timetable & Alert History */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Column 1: Today's Periods Timetable (2 cols wide on desktop) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl shadow-sm border border-slate-200/80 p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-indigo-600" />
                  Today's Period Schedule & Live Status
                </h3>
                <p className="text-xs text-slate-500">Breakdown of morning and afternoon academic sessions</p>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 bg-slate-100 text-slate-700 rounded-lg">
                Today: {new Date().toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' })}
              </span>
            </div>

            <div className="space-y-3">
              {periods.filter(p => !p.isBreak).map((period, index) => {
                // Check if there is an attendance record for this student for this period
                const record = studentRecords.find(r => r.periodId === period.id);
                const status = record ? record.status : 'present';

                return (
                  <div
                    key={period.id}
                    className={`p-4 rounded-2xl border transition-all flex items-center justify-between ${
                      status === 'absent'
                        ? 'bg-rose-50/70 border-rose-200'
                        : 'bg-slate-50/70 border-slate-200 hover:border-indigo-300'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs ${
                        period.type === 'morning' ? 'bg-indigo-100 text-indigo-700' : 'bg-purple-100 text-purple-700'
                      }`}>
                        P{period.periodNumber}
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-slate-900 text-sm">{period.name}</h4>
                          <span className="text-[10px] px-2 py-0.5 rounded font-semibold uppercase bg-slate-200 text-slate-700">
                            {period.type}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 font-mono mt-0.5">
                          {period.startTime} - {period.endTime}
                        </p>
                      </div>
                    </div>

                    <div>
                      {status === 'absent' ? (
                        <div className="text-right">
                          <span className="px-3 py-1 rounded-full text-xs font-bold bg-rose-600 text-white shadow-sm inline-flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" /> Marked Absent
                          </span>
                          <p className="text-[10px] text-rose-600 mt-1">Parent Call Dispatched</p>
                        </div>
                      ) : (
                        <div className="text-right">
                          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 inline-flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Present
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Parent Leave Application Form */}
          <div className="bg-white rounded-3xl shadow-sm border border-slate-200/80 p-6 space-y-4">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <FileText className="w-5 h-5 text-indigo-600" />
                Parent Leave Note & Reason Submission
              </h3>
              <p className="text-xs text-slate-500">
                Submit medical, emergency, or family leave note directly to the Head of Department.
              </p>
            </div>

            {leaveSubmitted ? (
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-emerald-800 text-xs flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <div>
                  <p className="font-bold">Leave Request Submitted Successfully!</p>
                  <p className="text-[11px] text-emerald-700">The attendance administrator and class mentor have been notified.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleApplyLeave} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">Leave Date</label>
                    <input
                      type="date"
                      value={leaveDate}
                      onChange={(e) => setLeaveDate(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">Parent Phone (+91)</label>
                    <input
                      type="text"
                      disabled
                      value={selectedStudent.parentPhone}
                      className="w-full px-3 py-2 bg-slate-100 border border-slate-200 rounded-xl text-xs font-mono text-slate-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Detailed Reason for Absence</label>
                  <textarea
                    rows={3}
                    required
                    value={leaveReason}
                    onChange={(e) => setLeaveReason(e.target.value)}
                    placeholder="e.g. My ward has high fever and was advised rest by Dr. Rao. Medical certificate will be attached tomorrow..."
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs rounded-xl shadow-md shadow-indigo-600/20 flex items-center gap-2 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" /> Submit Parent Leave Note
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Column 2: Parent Alert Inbox & Telugu Audio Playback */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl shadow-sm border border-slate-200/80 p-6 space-y-4">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Volume2 className="w-5 h-5 text-indigo-600" />
                Telugu AI Call & SMS Alerts
              </h3>
              <p className="text-xs text-slate-500">History of calls placed to +91 {selectedStudent.parentPhone}</p>
            </div>

            {studentAlerts.length === 0 ? (
              <div className="p-6 text-center text-slate-400 space-y-2">
                <CheckCircle2 className="w-8 h-8 mx-auto text-emerald-400" />
                <p className="text-xs font-medium text-slate-600">No absence alerts for {selectedStudent.name}.</p>
                <p className="text-[11px]">Regular attendance is in good standing.</p>
                
                <button
                  onClick={() => startTeluguCall(selectedStudent)}
                  className="mt-3 px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-semibold text-xs inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <PhoneCall className="w-3.5 h-3.5" /> Test Telugu Voice Call Now
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {studentAlerts.map(alert => (
                  <div key={alert.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-rose-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" /> Absent: {alert.periodName}
                      </span>
                      <span className="font-mono text-[10px] text-slate-400">{alert.timestamp}</span>
                    </div>

                    <p className="text-slate-600 text-[11px] leading-relaxed bg-white p-2.5 rounded-xl border border-slate-200">
                      <strong>SMS Sent:</strong> "{alert.smsMessage}"
                    </p>

                    <div className="pt-1">
                      <button
                        onClick={() => startTeluguCall(selectedStudent, alert.periodName, alert.periodTiming)}
                        className="w-full py-2 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                      >
                        <Volume2 className="w-3.5 h-3.5" /> Replay Telugu Voice Call
                      </button>
                    </div>

                    {alert.parentReasonGiven && (
                      <div className="p-2 bg-emerald-50 border border-emerald-200 rounded-xl text-[11px] text-emerald-800">
                        <strong>Logged Reason:</strong> {alert.parentReasonGiven}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
};
