import React, { useState, useEffect } from 'react';
import { useAttendance } from '../../context/AttendanceContext';
import type { AttendanceStatus, Student } from '../../types';
import { speakTeluguMessage } from '../../services/voiceCallService';

export const TeacherPortal: React.FC = () => {
  const {
    students,
    periods,
    classes,
    markStudentAbsentInstantly,
    markMultipleStudentsAbsent,
    markStudentStatus,
    activeBackgroundCalls,
    setInspectingCall,
    attendanceRecords,
    masterPhone,
    setMasterPhone,
    simulateParentCallback,
    shouldCallParent,
    setShouldCallParent,
    openwaOnline,
    n8nConfig,
  } = useAttendance();

  // Test Demo Student State (User requested test data controls)
  const [testStudentName, setTestStudentName] = useState('Raj');
  const [testRollNumber, setTestRollNumber] = useState('24ECE101');
  const [testGender, setTestGender] = useState<'male' | 'female'>('male');
  const [testParentPhone, setTestParentPhone] = useState(masterPhone || '9390472505');
  const [testTriggering, setTestTriggering] = useState(false);

  // Box 1: Class / Branch / Section Dropdown Selection
  const [selectedClassId, setSelectedClassId] = useState<string>('ece-a');

  // Box 2: Date Selector
  const [selectedDate, setSelectedDate] = useState<string>(() => new Date().toISOString().split('T')[0]);

  // Box 3: Time Period & Schedule Dropdown (9 to 10, 10 to 11, etc.)
  const [selectedPeriodId, setSelectedPeriodId] = useState<string>(periods[0]?.id || 'p1');

  // Box 4: Subject Course Dropdown
  const [selectedSubject, setSelectedSubject] = useState<string>('Digital Signal Processing (EC401)');

  const [searchStudent, setSearchStudent] = useState<string>('');
  const [attendanceState, setAttendanceState] = useState<Record<string, AttendanceStatus>>({});
  const [confirmAllAbsentModal, setConfirmAllAbsentModal] = useState(false);

  const activeClass = classes.find(c => c.id === selectedClassId) || classes[0];
  const activePeriod = periods.find(p => p.id === selectedPeriodId) || periods[0];

  // Students for the active class selected in Box 1
  const classStudents = students.filter(
    s => s.branch === activeClass.branch && s.section === activeClass.section
  );

  // Initialize status from local/backend records or default present
  useEffect(() => {
    const initial: Record<string, AttendanceStatus> = {};
    classStudents.forEach(s => {
      const existing = attendanceRecords.find(
        r => r.date === selectedDate && r.periodId === selectedPeriodId && r.studentId === s.id
      );
      initial[s.id] = existing ? existing.status : 'present';
    });
    setAttendanceState(initial);
  }, [selectedClassId, selectedPeriodId, selectedDate, students.length, attendanceRecords.length]);

  // When teacher clicks Absent on ANY student:
  // Immediately marks absent + triggers backend SMS, WhatsApp, and AI background call!
  const handleToggleStatus = (student: Student, status: AttendanceStatus) => {
    setAttendanceState(prev => ({ ...prev, [student.id]: status }));

    if (status === 'absent') {
      markStudentAbsentInstantly(
        student,
        selectedPeriodId,
        activePeriod.name,
        `${activePeriod.startTime} - ${activePeriod.endTime}`,
        activeClass.displayName,
        selectedSubject
      );
    } else {
      markStudentStatus(
        student,
        selectedPeriodId,
        activePeriod.name,
        `${activePeriod.startTime} - ${activePeriod.endTime}`,
        activeClass.displayName,
        status as 'present' | 'late'
      );
    }
  };

  // Mark all present
  const handleMarkAllPresent = () => {
    const next: Record<string, AttendanceStatus> = {};
    classStudents.forEach(s => {
      next[s.id] = 'present';
      markStudentStatus(
        s,
        selectedPeriodId,
        activePeriod.name,
        `${activePeriod.startTime} - ${activePeriod.endTime}`,
        activeClass.displayName,
        'present'
      );
    });
    setAttendanceState(next);
  };

  // Mark everyone absent (calls all parents in backend!)
  const handleMarkAllAbsentConfirmed = () => {
    const next: Record<string, AttendanceStatus> = {};
    classStudents.forEach(s => {
      next[s.id] = 'absent';
    });
    setAttendanceState(next);
    setConfirmAllAbsentModal(false);

    markMultipleStudentsAbsent(
      classStudents,
      selectedPeriodId,
      activePeriod.name,
      `${activePeriod.startTime} - ${activePeriod.endTime}`,
      activeClass.displayName
    );
  };

  // Export attendance to CSV
  const handleExportCSV = () => {
    const headers = ['Roll Number', 'Student Name', 'Class', 'Subject', 'Period', 'Date', 'Status', 'Parent Phone'];
    const rows = classStudents.map(s => [
      s.rollNumber,
      s.name,
      activeClass.displayName,
      selectedSubject,
      activePeriod.name,
      selectedDate,
      attendanceState[s.id] || 'present',
      masterPhone || s.parentPhone,
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Attendance_${activeClass.displayName}_${selectedDate}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Metrics
  const total = classStudents.length;
  const presentCount = Object.values(attendanceState).filter(s => s === 'present').length;
  const absentCount = Object.values(attendanceState).filter(s => s === 'absent').length;
  const lateCount = Object.values(attendanceState).filter(s => s === 'late').length;
  const rate = total > 0 ? Math.round((presentCount / total) * 100) : 0;

  // Filter within class
  const displayedStudents = classStudents.filter(s =>
    s.name.toLowerCase().includes(searchStudent.toLowerCase()) ||
    s.rollNumber.toLowerCase().includes(searchStudent.toLowerCase()) ||
    s.parentPhone.includes(searchStudent)
  );

  return (
    <div className="attendance-page">
      
      {/* Verix Attendance Header */}
      <div className="attendance-header">
        <div>
          <div className="attendance-kicker">Attendance Management</div>
          <h1 className="attendance-title">Daily Attendance</h1>
          <p className="attendance-subtitle">
            Mark, review and save student attendance with autonomous Telugu AI Voice Telephony & SMS dispatch.
          </p>
        </div>
        <div className="teacher-badge">
          <span style={{ color: '#10b981' }}>●</span>
          <span>MIC College of Technology Faculty</span>
        </div>
      </div>

      {/* Verix Selection Card (4-Box Controls + Actions) */}
      <div className="attendance-card selection-card">
        <div className="card-heading">
          <div className="card-heading-left">
            <h3>Attendance Session Controls</h3>
            <p>Select class section, date, period schedule and sender caller ID number.</p>
          </div>
          <div className="selection-actions">
            {/* Play Telugu AI Call Demo */}
            <button
              onClick={() => {
                const s = classStudents.find(st => st.rollNumber === '24ECE101') || classStudents[0] || students[0];
                const isFemale = s.gender === 'female';
                const relation = isFemale ? 'అమ్మాయి' : 'అబ్బాయి';
                const script = `నమస్కారం అండి, మేము MIC కాలేజ్ ఆఫ్ టెక్నాలజీ (MIC College of Technology) నుండి మాట్లాడుతున్నాము. ఈరోజు మీ ${relation} ${s.name} (${s.rollNumber}) కాలేజీకి రాలేదు. ఎందుకు మీ ${relation} ఆబ్సెంట్ అయ్యారు? కారణం చెప్పగలరా అండి?`;
                speakTeluguMessage(script);
                handleToggleStatus(s, 'absent');
              }}
              className="primary-button"
              title="Hear the MIC College of Technology AI voice speak in Telugu through your speaker"
            >
              🔊 Test Telugu AI Call (Raj)
            </button>

            {/* Inbound Parent Callback */}
            <button
              onClick={() => simulateParentCallback(masterPhone)}
              className="neutral-button"
              title="Simulate the parent giving an incoming call to the College AI number"
            >
              📲 Inbound Parent Callback
            </button>
          </div>
        </div>

        {/* 4 Control Boxes */}
        <div className="selection-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))' }}>
          
          {/* BOX 1: Class / Branch / Section Selection */}
          <div>
            <label className="field-label">Box 1: Class / Section</label>
            <select
              value={selectedClassId}
              onChange={e => setSelectedClassId(e.target.value)}
              className="field-input"
            >
              <option value="ece-a">ECE - Section A (Raj Kumar, Vamsi, Bhanu, Kiran, Reddy...)</option>
              <option value="ece-b">ECE - Section B (Ananya, Sai Teja, Tarun...)</option>
              <option value="ece-c">ECE - Section C (Rohit Naidu, Harika...)</option>
              <option value="bca">BCA - Computer Applications (Rahul, Sneha...)</option>
              <option value="cse-a">CSE - Section A (Akhil Gupta, Pooja...)</option>
              <option value="cse-b">CSE - Section B (Manoj Varma, Keerthi...)</option>
              <option value="it">IT - Information Technology (Naveen, Bhavana...)</option>
            </select>
          </div>

          {/* BOX 2: Date Selector */}
          <div>
            <label className="field-label">Box 2: Attendance Date</label>
            <input
              type="date"
              value={selectedDate}
              onChange={e => setSelectedDate(e.target.value)}
              className="field-input"
            />
          </div>

          {/* BOX 3: Time Period & Schedule */}
          <div>
            <label className="field-label">Box 3: Time Period (Schedule)</label>
            <select
              value={selectedPeriodId}
              onChange={e => setSelectedPeriodId(e.target.value)}
              className="field-input"
            >
              <option value="p1">Period 1: 09:00 AM - 10:00 AM</option>
              <option value="p2">Period 2: 10:00 AM - 11:00 AM</option>
              <option value="p3">Period 3: 11:15 AM - 12:15 PM</option>
              <option value="p4">Period 4: 12:15 PM - 01:15 PM</option>
              <option value="p5">Period 5: 02:00 PM - 03:00 PM</option>
              <option value="p6">Period 6: 03:00 PM - 04:00 PM</option>
            </select>
          </div>

          {/* BOX 4: Sender / Caller ID Phone Number */}
          <div>
            <label className="field-label">Box 4: Target Parent Phone</label>
            <input
              type="text"
              value={masterPhone}
              onChange={e => {
                setMasterPhone(e.target.value);
                setTestParentPhone(e.target.value);
              }}
              className="field-input"
              placeholder="9390472505"
            />
          </div>

          {/* BOX 5: Call Option Toggle (User Requirement) */}
          <div>
            <label className="field-label">Box 5: Voice Call Option</label>
            <button
              type="button"
              onClick={() => setShouldCallParent(!shouldCallParent)}
              style={{
                width: '100%',
                padding: '8px 12px',
                borderRadius: '8px',
                border: shouldCallParent ? '2px solid #2563eb' : '2px solid #94a3b8',
                background: shouldCallParent ? '#eff6ff' : '#f8fafc',
                color: shouldCallParent ? '#1d4ed8' : '#64748b',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                height: 42,
              }}
              title="Click to toggle whether absent alert should also place a voice call or only send message"
            >
              <span>{shouldCallParent ? '📞 Call Parent: ON' : '🔇 Call Parent: OFF'}</span>
              <span
                style={{
                  padding: '2px 8px',
                  borderRadius: 12,
                  background: shouldCallParent ? '#2563eb' : '#cbd5e1',
                  color: '#fff',
                  fontSize: 10,
                }}
              >
                {shouldCallParent ? 'Voice + WhatsApp' : 'WhatsApp Only'}
              </span>
            </button>
          </div>

        </div>
      </div>

      {/* Interactive Test & Demo Data Center */}
      <div className="attendance-card" style={{ background: '#f8fafc', border: '1.5px solid #cbd5e1', padding: '16px 20px', borderRadius: 16 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12, borderBottom: '1px solid #e2e8f0', paddingBottom: 12, marginBottom: 14 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 18 }}>🧪</span>
              <h4 style={{ fontWeight: 800, fontSize: 14, color: '#0f172a', margin: 0 }}>
                Live Test Data & Automation Control
              </h4>
              <span style={{ fontSize: 11, background: '#dbeafe', color: '#1e40af', padding: '2px 8px', borderRadius: 6, fontWeight: 700 }}>
                n8n Backend + Local WhatsApp (owa_k1)
              </span>
            </div>
            <p style={{ fontSize: 12, color: '#64748b', margin: '4px 0 0 0' }}>
              Whenever you click "Absent", it immediately sends <em>"Your son or daughter [name] is absent today, [date]"</em> to this number. Option to call is <strong>{shouldCallParent ? 'ENABLED (Calls Parent)' : 'DISABLED (Message Only)'}</strong>.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {/* WhatsApp Gateway Status */}
            <span style={{ fontSize: 11, fontWeight: 700, padding: '4px 10px', borderRadius: 8, background: openwaOnline ? '#dcfce7' : '#fee2e2', color: openwaOnline ? '#15803d' : '#b91c1c', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <span>{openwaOnline ? '●' : '○'}</span>
              <span>WhatsApp: {openwaOnline ? 'OpenWA Port 2785' : 'Offline'}</span>
            </span>

            {/* n8n Status */}
            <span style={{ fontSize: 11, fontWeight: 700, padding: '4px 10px', borderRadius: 8, background: '#ede9fe', color: '#6d28d9', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <span>●</span>
              <span>n8n Cloud Automation</span>
            </span>
          </div>
        </div>

        {/* Test Data Fields & Direct Trigger Button */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr)) 180px', gap: 10, alignItems: 'flex-end' }}>
          <div>
            <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: '#475569', marginBottom: 4 }}>
              Student Name
            </label>
            <input
              type="text"
              value={testStudentName}
              onChange={e => setTestStudentName(e.target.value)}
              className="field-input"
              style={{ height: 38, fontSize: 12 }}
              placeholder="e.g. Raj"
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: '#475569', marginBottom: 4 }}>
              Roll Number
            </label>
            <input
              type="text"
              value={testRollNumber}
              onChange={e => setTestRollNumber(e.target.value)}
              className="field-input"
              style={{ height: 38, fontSize: 12 }}
              placeholder="e.g. 24ECE101"
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: '#475569', marginBottom: 4 }}>
              Relation Wording
            </label>
            <select
              value={testGender}
              onChange={e => setTestGender(e.target.value as 'male' | 'female')}
              className="field-input"
              style={{ height: 38, fontSize: 12 }}
            >
              <option value="male">Son (అబ్బాయి)</option>
              <option value="female">Daughter (అమ్మాయి)</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: '#475569', marginBottom: 4 }}>
              Parent Phone (+91)
            </label>
            <input
              type="text"
              value={testParentPhone}
              onChange={e => {
                setTestParentPhone(e.target.value);
                setMasterPhone(e.target.value);
              }}
              className="field-input"
              style={{ height: 38, fontSize: 12 }}
              placeholder="9390472505"
            />
          </div>

          <div>
            <button
              type="button"
              disabled={testTriggering}
              onClick={async () => {
                setTestTriggering(true);
                const testStudent: Student = {
                  id: `demo-${Date.now()}`,
                  name: testStudentName || 'Raj',
                  rollNumber: testRollNumber || '24ECE101',
                  gender: testGender,
                  parentName: `${testStudentName || 'Raj'} Parent`,
                  parentPhone: testParentPhone || masterPhone || '9390472505',
                  branch: activeClass.branch,
                  section: activeClass.section,
                  semester: 4,
                };
                await markStudentAbsentInstantly(
                  testStudent,
                  selectedPeriodId,
                  activePeriod.name,
                  `${activePeriod.startTime} - ${activePeriod.endTime}`,
                  activeClass.displayName,
                  selectedSubject
                );
                setTimeout(() => setTestTriggering(false), 1200);
              }}
              className="primary-button"
              style={{
                width: '100%',
                height: 38,
                background: '#dc2626',
                borderColor: '#b91c1c',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
                fontSize: 12,
                fontWeight: 700,
              }}
              title="Directly trigger Absent button with this test data"
            >
              <span>{testTriggering ? '⏳ Dispatched!' : '⚡ Test Absent Click'}</span>
            </button>
          </div>
        </div>

        {/* Live Message Preview */}
        <div style={{ marginTop: 10, padding: '8px 12px', background: '#fff', borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 11, color: '#334155' }}>
          <strong>Generated WhatsApp Alert:</strong> "Your {testGender === 'female' ? 'daughter' : 'son'} {testStudentName || 'Student'} is absent today, {selectedDate}." {shouldCallParent ? '• 📞 [Will also place Telugu AI Call]' : '• 🔇 [Call is Muted/Disabled]'}
        </div>
      </div>

      {/* Verix 5-Card Summary Grid */}
      <div className="summary-grid">
        <div className="summary-card summary-total">
          <div className="summary-label">Total Enrolled</div>
          <div className="summary-value">{total}</div>
          <div className="summary-extra">Class {activeClass.displayName}</div>
        </div>

        <div className="summary-card summary-present">
          <div className="summary-label">Present Today</div>
          <div className="summary-value">{presentCount}</div>
          <div className="summary-extra">In Campus</div>
        </div>

        <div className="summary-card summary-absent">
          <div className="summary-label">Absent</div>
          <div className="summary-value">{absentCount}</div>
          <div className="summary-extra">Calls Dispatched</div>
        </div>

        <div className="summary-card summary-unmarked">
          <div className="summary-label">Late / Leave</div>
          <div className="summary-value">{lateCount}</div>
          <div className="summary-extra">Recorded by AI</div>
        </div>

        <div className="summary-card summary-rate">
          <div className="summary-label">Attendance Rate</div>
          <div className="summary-value">{rate}%</div>
          <div className="summary-extra">Session Average</div>
        </div>
      </div>

      {/* Verix Toolbar Card */}
      <div className="attendance-card toolbar-card">
        <div className="toolbar">
          <div className="toolbar-left">
            <span className="toolbar-title">Batch Actions:</span>
            <button onClick={handleMarkAllPresent} className="success-button">
              ✓ Mark All Present
            </button>
            <button onClick={() => setConfirmAllAbsentModal(true)} className="danger-button">
              ✕ Mark All Absent (Trigger Telugu Calls)
            </button>
          </div>

          <div className="save-area">
            <input
              type="text"
              value={searchStudent}
              onChange={e => setSearchStudent(e.target.value)}
              placeholder="Search student or roll no..."
              className="field-input"
              style={{ width: 220, height: 38 }}
            />
            <button onClick={handleExportCSV} className="secondary-button" style={{ height: 38 }}>
              Export CSV
            </button>
          </div>
        </div>
      </div>

      {/* Verix Student Table Card */}
      <div className="attendance-card student-card">
        <div className="student-header">
          <div>
            <h3>Student Attendance Roster</h3>
            <p>Class: {activeClass.displayName} • Period: {activePeriod.startTime} - {activePeriod.endTime} • Academic Year 2026-27</p>
          </div>
          <div className="date-badge">📅 {selectedDate}</div>
        </div>

        <div className="student-table-wrapper">
          <table className="student-table">
            <thead>
              <tr>
                <th className="number-cell">#</th>
                <th className="roll-cell">Roll No</th>
                <th className="student-name-cell">Student Name</th>
                <th>Parent Name & Phone</th>
                <th>Status Badge</th>
                <th>Attendance Actions</th>
                <th style={{ textAlign: 'right', paddingRight: 20 }}>Live AI Voice Telephony</th>
              </tr>
            </thead>
            <tbody>
              {displayedStudents.map((student, idx) => {
                const currentStatus = attendanceState[student.id] || 'present';
                const isAbsent = currentStatus === 'absent';
                const isRaj = student.rollNumber === '24ECE101';
                const activeCall = activeBackgroundCalls.find(c => c.studentId === student.id);

                return (
                  <tr key={student.id}>
                    
                    {/* Index */}
                    <td className="number-cell">{idx + 1}</td>

                    {/* Roll No */}
                    <td className="roll-cell">
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <span>{student.rollNumber}</span>
                        {isRaj && (
                          <span className="attendance-kicker" style={{ padding: '2px 6px', fontSize: 9, margin: 0 }}>
                            DEMO
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Student Name */}
                    <td className="student-name-cell">
                      <div className="student-name">{student.name}</div>
                      <div className="student-meta">{student.branch} • Semester {student.semester || 4}</div>
                    </td>

                    {/* Parent Name & Phone */}
                    <td>
                      <div style={{ fontWeight: 700, color: '#334155' }}>{student.parentName}</div>
                      <div style={{ color: '#2563eb', fontWeight: 700, fontSize: 11, fontFamily: 'monospace' }}>
                        +91 {masterPhone || student.parentPhone}
                      </div>
                    </td>

                    {/* Status Badge */}
                    <td>
                      <span className={`status-badge status-${currentStatus}`}>
                        {currentStatus.toUpperCase()}
                      </span>
                    </td>

                    {/* Present / Absent / Late Status Actions */}
                    <td>
                      <div className="status-actions">
                        <button
                          type="button"
                          onClick={() => handleToggleStatus(student, 'present')}
                          className={`status-button status-present-button ${currentStatus === 'present' ? 'active' : ''}`}
                        >
                          PRESENT
                        </button>

                        <button
                          type="button"
                          onClick={() => handleToggleStatus(student, 'absent')}
                          className={`status-button status-absent-button ${isAbsent ? 'active' : ''}`}
                          title="Mark Absent: Dispatches SMS, WhatsApp, and calls parent directly in Telugu"
                        >
                          ABSENT
                        </button>

                        <button
                          type="button"
                          onClick={() => handleToggleStatus(student, 'late')}
                          className={`status-button status-unmarked-button ${currentStatus === 'late' ? 'active' : ''}`}
                        >
                          LATE
                        </button>
                      </div>
                    </td>

                    {/* Live AI Telephony Status */}
                    <td style={{ textAlign: 'right', paddingRight: 20 }}>
                      {activeCall ? (
                        <div
                          onClick={() => setInspectingCall(activeCall)}
                          className="unsaved-badge"
                          style={{
                            cursor: 'pointer',
                            background: '#eff6ff',
                            borderColor: '#bfdbfe',
                            color: '#1d4ed8',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 6
                          }}
                          title="Click to inspect live call transcript"
                        >
                          <span>📞</span>
                          <span>
                            {activeCall.status === 'dialing' && 'Dialing Parent...'}
                            {activeCall.status === 'ringing' && 'Ringing...'}
                            {activeCall.status === 'speaking' && 'AI Speaking (Telugu)'}
                            {activeCall.status === 'recorded' && 'Recording Reason...'}
                          </span>
                        </div>
                      ) : isAbsent ? (
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, color: '#15803d', fontWeight: 700, fontSize: 11 }}>
                          <span>✓</span>
                          <span>SMS & AI Call Dispatched</span>
                        </div>
                      ) : (
                        <span style={{ color: '#94a3b8', fontSize: 11 }}>Regular</span>
                      )}
                    </td>

                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Confirmation Modal for Marking All Absent */}
      {confirmAllAbsentModal && (
        <div style={{
          position: 'fixed',
          inset: 0,
          zIndex: 50,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'rgba(0,0,0,0.5)',
          padding: 16
        }}>
          <div className="attendance-card selection-card" style={{ maxWidth: 450, width: '100%' }}>
            <h3 style={{ margin: '0 0 8px', color: '#be123c', fontSize: 18 }}>Mark All Students Absent?</h3>
            <p style={{ color: '#59667a', fontSize: 12, lineHeight: 1.5, margin: '0 0 16px' }}>
              This will mark all <strong>{classStudents.length} students</strong> as absent.
              The backend will automatically dispatch SMS & WhatsApp alerts to parents, and initiate automated Telugu AI Voice Calls directly in the background.
            </p>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
              <button onClick={() => setConfirmAllAbsentModal(false)} className="neutral-button">
                Cancel
              </button>
              <button onClick={handleMarkAllAbsentConfirmed} className="danger-button">
                Confirm & Dispatch Calls
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
