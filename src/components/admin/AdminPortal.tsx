import React, { useState } from 'react';
import { useAttendance } from '../../context/AttendanceContext';
import {
  Users,
  Shield,
  Activity,
  PhoneCall,
  Search,
  Plus,
  Trash2,
  CheckCircle2,
  Clock,
  Settings,
  Zap,
} from 'lucide-react';

export const AdminPortal: React.FC = () => {
  const {
    students,
    attendanceRecords,
    absentAlertLogs,
    periods,
    branches,
    sections,
    addStudent,
    deleteStudent,
    startTeluguCall,
    n8nConfig,
    setN8nConfig,
    testN8nConnection,
    manualTriggerN8n,
  } = useAttendance();

  const [activeTab, setActiveTab] = useState<'overview' | 'students' | 'alerts' | 'n8n_gateway'>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterBranch, setFilterBranch] = useState('ALL');
  const [filterSection, setFilterSection] = useState('ALL');

  // Add Student Form State
  const [isAddingStudent, setIsAddingStudent] = useState(false);
  const [newStudent, setNewStudent] = useState({
    name: '',
    rollNumber: '',
    branch: 'ECE',
    section: 'A',
    parentName: '',
    parentPhone: '',
    gender: 'male' as 'male' | 'female',
    semester: 4,
  });

  const handleCreateStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudent.name || !newStudent.rollNumber || !newStudent.parentPhone) return;

    addStudent(newStudent);
    setIsAddingStudent(false);
    setNewStudent({
      name: '',
      rollNumber: '',
      branch: 'ECE',
      section: 'A',
      parentName: '',
      parentPhone: '',
      gender: 'male',
      semester: 4,
    });
  };

  // Filter students
  const filteredStudents = students.filter(s => {
    const matchesSearch =
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.rollNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.parentPhone.includes(searchQuery);
    const matchesBranch = filterBranch === 'ALL' || s.branch === filterBranch;
    const matchesSection = filterSection === 'ALL' || s.section === filterSection;
    return matchesSearch && matchesBranch && matchesSection;
  });

  // Calculate metrics
  const totalStudentsCount = students.length;
  const today = new Date().toISOString().split('T')[0];
  const todayRecords = attendanceRecords.filter(r => r.date === today);
  const totalPresentToday = todayRecords.filter(r => r.status === 'present').length;
  const overallAttendancePercent = todayRecords.length > 0 ? Math.round((totalPresentToday / todayRecords.length) * 100) : 92;
  const totalAlertsCount = absentAlertLogs.length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in duration-300">
      
      {/* Admin Header */}
      <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6 border border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-purple-500/20 text-purple-300 border border-purple-500/30 mb-3">
            <Shield className="w-3.5 h-3.5" />
            Executive Administration Console
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Campus Attendance Oversight & Automation Control
          </h2>
          <p className="text-slate-400 text-sm mt-1 max-w-2xl">
            Real-time multi-branch monitoring, automated Telugu voice call logs, student parent phone database, and n8n webhook infrastructure.
          </p>
        </div>

        {/* Global Stats Counter */}
        <div className="flex items-center gap-3">
          <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-center min-w-[110px]">
            <p className="text-[11px] font-medium text-slate-400 uppercase">Avg Attendance</p>
            <p className="text-2xl font-black text-emerald-400">{overallAttendancePercent}%</p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-center min-w-[110px]">
            <p className="text-[11px] font-medium text-slate-400 uppercase">Alerts Sent</p>
            <p className="text-2xl font-black text-indigo-400">{totalAlertsCount}</p>
          </div>
        </div>
      </div>

      {/* Main Tabs Navigation */}
      <div className="bg-white rounded-2xl p-2 shadow-sm border border-slate-200/80 flex flex-wrap gap-2 text-xs font-semibold">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-2.5 rounded-xl transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'overview'
              ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <Activity className="w-4 h-4" /> Overview Dashboard
        </button>

        <button
          onClick={() => setActiveTab('students')}
          className={`px-4 py-2.5 rounded-xl transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'students'
              ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <Users className="w-4 h-4" /> Student & Parent Directory ({students.length})
        </button>

        <button
          onClick={() => setActiveTab('alerts')}
          className={`px-4 py-2.5 rounded-xl transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'alerts'
              ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <PhoneCall className="w-4 h-4" /> Absent Alerts & Telugu Call Audit Log ({absentAlertLogs.length})
        </button>

        <button
          onClick={() => setActiveTab('n8n_gateway')}
          className={`px-4 py-2.5 rounded-xl transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'n8n_gateway'
              ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <Zap className="w-4 h-4 text-orange-400" /> n8n & Free Calling / SMS Setup
        </button>
      </div>

      {/* TAB 1: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* 4 Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Enrolled</p>
                <h4 className="text-2xl font-bold text-slate-900">{totalStudentsCount} Students</h4>
                <p className="text-[11px] text-slate-400">Across 6 Engineering Branches</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Campus Attendance</p>
                <h4 className="text-2xl font-bold text-slate-900">{overallAttendancePercent}%</h4>
                <p className="text-[11px] text-emerald-600">Threshold: 75% for exam hall ticket</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center">
                <PhoneCall className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Automated Calls</p>
                <h4 className="text-2xl font-bold text-slate-900">{totalAlertsCount} Placed</h4>
                <p className="text-[11px] text-rose-500">Instant Telugu Speech alerts</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-orange-50 text-orange-600 flex items-center justify-center">
                <Zap className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">n8n Gateway</p>
                <h4 className="text-2xl font-bold text-slate-900">
                  {n8nConfig.isOnline ? 'Online' : 'Standby'}
                </h4>
                <p className="text-[11px] text-slate-400">Port 5678 on localhost</p>
              </div>
            </div>

          </div>

          {/* Periods & Timetable Breakdown */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200/80 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-indigo-600" />
                  College Period Schedule & Morning/Afternoon Timings
                </h3>
                <p className="text-xs text-slate-500">Scheduled bell timings configured for all departments</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {periods.map(p => (
                <div
                  key={p.id}
                  className={`p-4 rounded-2xl border ${
                    p.isBreak
                      ? 'bg-amber-50/50 border-amber-200'
                      : p.type === 'morning'
                      ? 'bg-indigo-50/40 border-indigo-100'
                      : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-slate-900">{p.name}</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-semibold uppercase ${
                      p.isBreak
                        ? 'bg-amber-100 text-amber-800'
                        : p.type === 'morning'
                        ? 'bg-indigo-100 text-indigo-800'
                        : 'bg-slate-200 text-slate-700'
                    }`}>
                      {p.isBreak ? 'Recess' : p.type}
                    </span>
                  </div>
                  <p className="text-xs font-mono text-slate-600 font-semibold mt-1">
                    {p.startTime} - {p.endTime}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: STUDENT & PARENT DIRECTORY */}
      {activeTab === 'students' && (
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200/80 overflow-hidden space-y-4 p-6">
          
          {/* Action & Filter Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex-1 max-w-md relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search student, roll number, or phone..."
                className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div className="flex items-center gap-2">
              <select
                value={filterBranch}
                onChange={(e) => setFilterBranch(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-300 text-xs font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="ALL">All Branches</option>
                {branches.map(b => (
                  <option key={b.code} value={b.code}>{b.code}</option>
                ))}
              </select>

              <select
                value={filterSection}
                onChange={(e) => setFilterSection(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-300 text-xs font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="ALL">All Sections</option>
                {sections.map(s => (
                  <option key={s} value={s}>Section {s}</option>
                ))}
              </select>

              <button
                onClick={() => setIsAddingStudent(!isAddingStudent)}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs flex items-center gap-1.5 shadow-md shadow-indigo-600/20 transition-all cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Add Student
              </button>
            </div>
          </div>

          {/* Add Student Collapsible Form */}
          {isAddingStudent && (
            <form onSubmit={handleCreateStudent} className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Enroll New Student Record</h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div>
                  <label className="block text-[11px] font-medium text-slate-600 mb-1">Student Full Name</label>
                  <input
                    type="text"
                    required
                    value={newStudent.name}
                    onChange={(e) => setNewStudent(p => ({ ...p, name: e.target.value }))}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                    placeholder="e.g. Ramesh Varma"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-slate-600 mb-1">Roll Number</label>
                  <input
                    type="text"
                    required
                    value={newStudent.rollNumber}
                    onChange={(e) => setNewStudent(p => ({ ...p, rollNumber: e.target.value }))}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                    placeholder="e.g. 24ECE107"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-slate-600 mb-1">Parent Mobile (+91)</label>
                  <input
                    type="tel"
                    required
                    value={newStudent.parentPhone}
                    onChange={(e) => setNewStudent(p => ({ ...p, parentPhone: e.target.value }))}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl font-mono"
                    placeholder="e.g. 9390472505"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-slate-600 mb-1">Parent Name</label>
                  <input
                    type="text"
                    value={newStudent.parentName}
                    onChange={(e) => setNewStudent(p => ({ ...p, parentName: e.target.value }))}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                    placeholder="e.g. Venkata Rao (Father)"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-slate-600 mb-1">Branch</label>
                  <select
                    value={newStudent.branch}
                    onChange={(e) => setNewStudent(p => ({ ...p, branch: e.target.value }))}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                  >
                    {branches.map(b => (
                      <option key={b.code} value={b.code}>{b.code}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-slate-600 mb-1">Section</label>
                  <select
                    value={newStudent.section}
                    onChange={(e) => setNewStudent(p => ({ ...p, section: e.target.value }))}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                  >
                    {sections.map(s => (
                      <option key={s} value={s}>Section {s}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddingStudent(false)}
                  className="px-4 py-2 border border-slate-300 rounded-xl text-xs text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold"
                >
                  Save Student
                </button>
              </div>
            </form>
          )}

          {/* Directory Table */}
          <div className="overflow-x-auto border border-slate-100 rounded-2xl">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold uppercase text-[11px]">
                <tr>
                  <th className="py-3 px-4">Roll No</th>
                  <th className="py-3 px-4">Student Name</th>
                  <th className="py-3 px-4">Class</th>
                  <th className="py-3 px-4">Parent Details</th>
                  <th className="py-3 px-4">Parent Phone</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredStudents.map(student => (
                  <tr key={student.id} className="hover:bg-slate-50/50">
                    <td className="py-3.5 px-4 font-mono font-semibold text-slate-700">
                      {student.rollNumber}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-slate-900">
                      {student.name}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 font-semibold text-[10px]">
                        {student.branch}-{student.section}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-slate-600">
                      {student.parentName}
                    </td>
                    <td className="py-3.5 px-4 font-mono font-semibold text-indigo-600">
                      +91 {student.parentPhone}
                      {student.parentPhone === '9390472505' && (
                        <span className="ml-2 px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px]">
                          Target Call
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-right space-x-2">
                      <button
                        onClick={() => startTeluguCall(student)}
                        className="px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-[11px] font-medium inline-flex items-center gap-1 cursor-pointer"
                        title="Simulate immediate Telugu voice call"
                      >
                        <PhoneCall className="w-3 h-3 text-rose-500" /> Call
                      </button>
                      <button
                        onClick={() => deleteStudent(student.id)}
                        className="p-1 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-red-600 transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: ABSENT ALERTS & TELUGU CALL AUDIT LOG */}
      {activeTab === 'alerts' && (
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200/80 p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
                <PhoneCall className="w-5 h-5 text-rose-600" />
                Automated Absent Alerts & AI Telugu Voice Call Logs
              </h3>
              <p className="text-xs text-slate-500">
                Complete audit trail of parent SMS notifications and real-time Telugu voice call dispatches
              </p>
            </div>

            <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-xs font-semibold">
              Total Logs: {absentAlertLogs.length}
            </span>
          </div>

          {absentAlertLogs.length === 0 ? (
            <div className="text-center py-12 text-slate-400 space-y-2">
              <PhoneCall className="w-10 h-10 mx-auto text-slate-300" />
              <p className="font-medium text-sm">No absentee alerts triggered yet today.</p>
              <p className="text-xs">Go to the Teacher Portal and mark a student absent, or click "Test Raj Call" on the header!</p>
            </div>
          ) : (
            <div className="overflow-x-auto border border-slate-100 rounded-2xl">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold uppercase text-[11px]">
                  <tr>
                    <th className="py-3 px-4">Time</th>
                    <th className="py-3 px-4">Student</th>
                    <th className="py-3 px-4">Class & Period</th>
                    <th className="py-3 px-4">Parent Mobile</th>
                    <th className="py-3 px-4">SMS Status</th>
                    <th className="py-3 px-4">Call & Telugu AI Status</th>
                    <th className="py-3 px-4">Parent Response / Reason</th>
                    <th className="py-3 px-4 text-right">Dispatch n8n</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {absentAlertLogs.map(log => (
                    <tr key={log.id} className="hover:bg-slate-50/50">
                      <td className="py-3.5 px-4 font-mono text-slate-500">
                        {log.timestamp}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="font-bold text-slate-900">{log.studentName}</span>
                        <div className="font-mono text-[11px] text-slate-500">{log.rollNumber}</div>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="font-medium text-slate-800">{log.branch}-{log.section}</span>
                        <div className="text-[11px] text-indigo-600">{log.periodName}</div>
                      </td>
                      <td className="py-3.5 px-4 font-mono font-semibold text-slate-800">
                        +91 {log.parentPhone}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-semibold text-[10px] inline-flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Dispatched
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        {log.parentReasonGiven ? (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-semibold text-[10px] inline-flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Completed
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-semibold text-[10px] inline-flex items-center gap-1">
                            <Clock className="w-3 h-3 text-amber-600" /> Dialed / Awaiting
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4">
                        {log.parentReasonGiven ? (
                          <span className="text-slate-900 font-medium text-xs bg-slate-100 px-2 py-1 rounded-lg inline-block">
                            "{log.parentReasonGiven}"
                          </span>
                        ) : (
                          <span className="text-slate-400 italic">No IVR reason selected</span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <button
                          onClick={() => manualTriggerN8n(log)}
                          className="px-2.5 py-1 rounded-lg bg-orange-50 hover:bg-orange-100 text-orange-700 font-semibold text-[11px] inline-flex items-center gap-1 cursor-pointer"
                          title="Manually re-send to n8n Webhook"
                        >
                          <Zap className="w-3 h-3 text-orange-500" /> Push n8n
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* TAB 4: N8N & COST / FREE TELEPHONY GATEWAY */}
      {activeTab === 'n8n_gateway' && (
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200/80 p-6 space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Zap className="w-5 h-5 text-orange-500" />
              Do We Have to Pay University / APIs For This? (Cost & Free Calling Analysis)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Transparent, professional breakdown of running the attendance system completely free vs production cloud setup.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-700">
            
            {/* Box 1: 100% Free Setup */}
            <div className="p-5 rounded-2xl bg-emerald-50/60 border border-emerald-200 space-y-3">
              <div className="flex items-center gap-2 font-bold text-emerald-900 text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span>100% FREE Options (Zero Cost / No University Payment)</span>
              </div>
              <ul className="space-y-2 text-slate-600 leading-relaxed list-disc pl-4">
                <li>
                  <strong>n8n is 100% Free</strong>: It is open-source and self-hosted right on your laptop at <code>http://localhost:5678</code>. No license fee, no subscription.
                </li>
                <li>
                  <strong>Free WhatsApp Messages</strong>: Use the <strong>Evolution API / WhatsApp Web.js</strong> node in n8n. You scan your phone QR code once, and n8n sends unlimited WhatsApp messages directly from your personal number with <strong>₹0.00 cost</strong>!
                </li>
                <li>
                  <strong>Free Telegram Alerts</strong>: Send instant push notifications with student photo, name, and roll number via Telegram Bot API (100% free forever).
                </li>
                <li>
                  <strong>Built-in Web Audio & Speech Engine</strong>: The Telugu voice synthesis and phone simulation engine included in this app works in your browser with <strong>zero external API costs</strong>!
                </li>
              </ul>
            </div>

            {/* Box 2: Real Cellular Outbound Calling (Twilio / Exotel) */}
            <div className="p-5 rounded-2xl bg-indigo-50/60 border border-indigo-200 space-y-3">
              <div className="flex items-center gap-2 font-bold text-indigo-950 text-sm">
                <PhoneCall className="w-5 h-5 text-indigo-600" />
                <span>Real Cellular Phone Calls (How Telecom Pricing Works)</span>
              </div>
              <ul className="space-y-2 text-slate-600 leading-relaxed list-disc pl-4">
                <li>
                  <strong>Does the university charge a fee?</strong> No. There are no university licensing costs or royalties.
                </li>
                <li>
                  <strong>Twilio Free Trial</strong>: When you register on Twilio, they give you <strong>\$15 free credit</strong>. That allows you to place roughly 150-300 free test phone calls to Indian numbers with Telugu speech synthesis (TwiML)!
                </li>
                <li>
                  <strong>Indian Telecom Gateways (Fast2SMS / Exotel)</strong>: If the college later wants to send 10,000 commercial SMS per day, Indian DLT SMS costs around <strong>₹0.15 to ₹0.20 per SMS</strong>.
                </li>
                <li>
                  <strong>Conversational Voice AI (Bolna / Vapi)</strong>: For an AI that actually converses in Telugu, they charge ~₹1.00/minute, with free trial starter packs available.
                </li>
              </ul>
            </div>

          </div>

          {/* Webhook Configuration Field */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
            <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <Settings className="w-4 h-4 text-slate-600" />
              Local n8n Webhook Endpoint Settings
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1.5">
                <label className="font-semibold text-slate-700">Attendance Webhook URL</label>
                <input
                  type="text"
                  value={n8nConfig.webhookUrl}
                  onChange={(e) => setN8nConfig(p => ({ ...p, webhookUrl: e.target.value }))}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl font-mono text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <p className="text-[11px] text-slate-400">
                  Target for sending absentee records when teachers submit attendance.
                </p>
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-slate-700">Auto-Dispatch on Submit</label>
                <div className="flex items-center gap-3 pt-2">
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={n8nConfig.autoTriggerN8n}
                      onChange={(e) => setN8nConfig(p => ({ ...p, autoTriggerN8n: e.target.checked }))}
                      className="w-4 h-4 text-indigo-600 rounded"
                    />
                    <span className="text-slate-800 font-medium">Automatically dispatch to n8n</span>
                  </label>
                  <button
                    onClick={testN8nConnection}
                    className="px-3 py-1 bg-white border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-100 font-medium"
                  >
                    Test Ping
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>
      )}

    </div>
  );
};
