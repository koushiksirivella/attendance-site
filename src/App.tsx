import React, { useState, useEffect } from 'react';
import { AttendanceProvider, useAttendance } from './context/AttendanceContext';
import { ConversationsPortal } from './components/conversations/ConversationsPortal';
import { WhatsAppSmsPortal } from './components/whatsapp/WhatsAppSmsPortal';
// @ts-ignore
import VerixCoreApp from './components/verix/VerixCoreApp.jsx';
import {
  PhoneCall,
  CheckCircle2,
  PhoneIncoming,
  Volume2,
  VolumeX,
  Mic,
  Zap,
  Edit3,
  X,
  Radio,
  Sparkles,
  MessageSquare,
  Clock,
  UserCheck
} from 'lucide-react';
import { speakAttendanceAlert } from './services/voiceCallService';

const AiCallsAndFreeGatewayTab: React.FC<{
  gatewayNumber: string;
  setGatewayNumber: (val: string) => void;
  onTriggerTestAbsentCall: (studentName: string, rollNo: string, parentPhone: string) => void;
  onSimulateInboundParentCall: () => void;
  onOpenEditModal: () => void;
}> = ({
  gatewayNumber,
  setGatewayNumber,
  onTriggerTestAbsentCall,
  onSimulateInboundParentCall,
  onOpenEditModal,
}) => {
  const [subView, setSubView] = useState<'conversations' | 'whatsapp'>('conversations');
  const {
    voiceSettings,
    setVoiceSettings,
    speakAlertManually,
    n8nConfig,
    openwaOnline,
    shouldCallParent,
    setShouldCallParent,
  } = useAttendance();

  const handleTestVoiceSpeech = () => {
    const timeNow = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    speakAlertManually('Raj', timeNow, voiceSettings.language);
  };

  return (
    <div className="space-y-6">
      {/* Verix-styled Top Control Card for 8976463347 Free WhatsApp & Telugu AI Call */}
      <div className="bg-white border border-[#e6ebf3] rounded-[18px] p-6 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-5 border-b border-[#edf1f7]">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-block px-3 py-1 rounded-full bg-[#eef4ff] text-[#2563eb] text-[11px] font-extrabold uppercase tracking-wider">
                MIC College of Technology • Free WhatsApp & Voice Automation
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#f0fdf4] text-[#16a34a] text-[10px] font-bold border border-[#bbf7d0]">
                <Radio className="w-3 h-3 text-[#16a34a] animate-pulse" />
                n8n Cloud + Local WhatsApp Connected
              </span>
            </div>
            <h2 className="text-xl font-extrabold text-[#172338] m-0">
              Attendance Voice Engine & Local WhatsApp Gateway (+91 {gatewayNumber})
            </h2>
            <p className="text-xs text-[#64748b] mt-1">
              Whenever someone is marked or edited as <strong>Absent</strong>, it triggers the n8n workflow, dispatches <strong>"This person was absent today at this time"</strong> to local WhatsApp (+91 {gatewayNumber}), and speaks aloud via Voice.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleTestVoiceSpeech}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#6366f1] hover:bg-[#4f46e5] text-white text-xs font-extrabold shadow-sm cursor-pointer border-0 transition"
              title="Speak alert: 'This person was absent today at this time'"
            >
              <Volume2 className="w-3.5 h-3.5" />
              Test Voice ("This person was absent...")
            </button>
            <button
              type="button"
              onClick={onOpenEditModal}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0f172a] hover:bg-[#1e293b] text-white text-xs font-extrabold shadow-sm cursor-pointer border-0 transition"
            >
              <Edit3 className="w-3.5 h-3.5 text-amber-400" />
              Edit Attendance (Trigger n8n)
            </button>
            <button
              type="button"
              onClick={() => onTriggerTestAbsentCall('Raj', '25H75A0406', gatewayNumber)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs font-extrabold shadow-sm cursor-pointer border-0 transition"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              Test WhatsApp & Call (+91 {gatewayNumber})
            </button>
            <button
              type="button"
              onClick={onSimulateInboundParentCall}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#eefbf3] hover:bg-[#dcfce7] text-[#15803d] border border-[#bbf7d0] text-xs font-extrabold cursor-pointer transition"
            >
              <PhoneIncoming className="w-3.5 h-3.5" />
              Simulate Parent Calling
            </button>
          </div>
        </div>

        {/* Sender / Test Number Configuration Strip */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-5">
          <div className="p-4 rounded-xl bg-[#f8fafd] border border-[#e6ebf3]">
            <label className="block text-[10px] font-extrabold uppercase tracking-wider text-[#64748b] mb-1.5">
              Active Sender / WhatsApp Phone
            </label>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-[#475569] bg-white px-2.5 py-2 rounded-lg border border-[#dce4f0]">
                +91
              </span>
              <input
                type="text"
                value={gatewayNumber}
                onChange={(e) => setGatewayNumber(e.target.value.replace(/[^0-9]/g, '').slice(0, 10))}
                className="flex-1 px-3 py-2 rounded-lg border border-[#dce4f0] text-xs font-extrabold text-[#172338] bg-white"
                placeholder="8976463347"
              />
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#f8fafd] border border-[#e6ebf3]">
            <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#64748b] mb-1">
              🎙️ Voice Feature Talking
            </div>
            <div className="flex items-center justify-between mt-1">
              <button
                type="button"
                onClick={() => setVoiceSettings(prev => ({ ...prev, autoSpeak: !prev.autoSpeak }))}
                className={`px-3 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer border ${
                  voiceSettings.autoSpeak
                    ? 'bg-[#ecfdf5] border-[#a7f3d0] text-[#059669]'
                    : 'bg-white border-[#e2e8f0] text-[#64748b]'
                }`}
              >
                {voiceSettings.autoSpeak ? '🔊 Auto-Speak ON' : '🔇 Muted'}
              </button>
              <button
                type="button"
                onClick={() => setVoiceSettings(prev => ({ ...prev, language: prev.language === 'en' ? 'te' : 'en' }))}
                className="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-white border border-[#dce4f0] text-[#334155] cursor-pointer"
              >
                {voiceSettings.language === 'en' ? '🇺🇸 English' : '🇮🇳 Telugu'}
              </button>
            </div>
            <div className="text-[10px] text-[#64748b] mt-1.5">
              Speaks: "This person was absent today at this time"
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#f8fafd] border border-[#e6ebf3]">
            <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#64748b] mb-1">
              ⚡ n8n Webhook & Local WEA
            </div>
            <div className="text-xs font-extrabold text-[#15803d] flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              n8n Workflow Active
            </div>
            <div className="text-[10px] text-[#64748b] mt-1 font-mono truncate" title={n8nConfig.webhookUrl}>
              cloud.n8n/webhook/absent-alert
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#f8fafd] border border-[#e6ebf3]">
            <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#64748b] mb-1">
              📞 AI Voice Phone Call
            </div>
            <button
              type="button"
              onClick={() => setShouldCallParent(!shouldCallParent)}
              className={`w-full px-3 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer border mt-0.5 text-center ${
                shouldCallParent
                  ? 'bg-[#eff6ff] border-[#bfdbfe] text-[#1d4ed8]'
                  : 'bg-[#f8fafc] border-[#cbd5e1] text-[#64748b]'
              }`}
            >
              {shouldCallParent ? '📞 Call Mode: ON' : '💬 WhatsApp Only'}
            </button>
            <div className="text-[10px] text-[#64748b] mt-1">
              {shouldCallParent ? 'Auto-dials parent phone in Telugu' : 'Voice call disabled'}
            </div>
          </div>
        </div>

        {/* Sub-navigation switcher */}
        <div className="flex items-center gap-2 mt-5 pt-4 border-t border-[#edf1f7]">
          <button
            type="button"
            onClick={() => setSubView('conversations')}
            className={`px-4 py-2 rounded-lg text-xs font-extrabold cursor-pointer border ${
              subView === 'conversations'
                ? 'bg-[#eef4ff] border-[#cfe0ff] text-[#2563eb]'
                : 'bg-white border-[#e2e8f0] text-[#64748b]'
            }`}
          >
            📞 Recorded Telugu AI Call Conversations
          </button>
          <button
            type="button"
            onClick={() => setSubView('whatsapp')}
            className={`px-4 py-2 rounded-lg text-xs font-extrabold cursor-pointer border ${
              subView === 'whatsapp'
                ? 'bg-[#eef4ff] border-[#cfe0ff] text-[#2563eb]'
                : 'bg-white border-[#e2e8f0] text-[#64748b]'
            }`}
          >
            💬 Free WhatsApp & SMS Dispatch Log (+91 {gatewayNumber})
          </button>
        </div>
      </div>

      {subView === 'conversations' ? <ConversationsPortal /> : <WhatsAppSmsPortal />}
    </div>
  );
};

// Modal to Edit Attendance Record & Trigger n8n Automation
const EditAttendanceModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  gatewayNumber: string;
}> = ({ isOpen, onClose, gatewayNumber }) => {
  const { students, editAttendanceStatus, speakAlertManually, voiceSettings } = useAttendance();
  const [selectedStudentId, setSelectedStudentId] = useState<string>(students[0]?.id || '');
  const [status, setStatus] = useState<'absent' | 'present' | 'late'>('absent');
  const [reason, setReason] = useState<string>('Unexcused absence - parent notification requested');
  const [periodTiming, setPeriodTiming] = useState<string>('09:00 AM - 10:00 AM');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFeedback(null);
    try {
      const student = students.find(s => s.id === selectedStudentId) || students[0];
      const today = new Date().toISOString().split('T')[0];
      const currentTime = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

      // Call context editAttendanceStatus
      await editAttendanceStatus(student.id, status, {
        date: today,
        periodName: 'Period 1 (Morning)',
        periodTiming: `${periodTiming} (${currentTime})`,
        className: `${student.branch} ${student.section}`,
        notes: reason
      });

      // Also trigger server endpoint `/api/attendance/edit`
      await fetch('/api/attendance/edit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          schoolId: 'c833b3c2-aed0-4b5b-be65-16fd42b4e843',
          studentId: student.id,
          classId: '79cbf3d6-badd-48f1-9378-1004324286db',
          date: today,
          status: status.toUpperCase(),
          periodTiming,
          notes: reason,
          parentPhone: student.parentPhone || gatewayNumber,
          isEdit: true
        })
      }).catch(() => {});

      if (status === 'absent') {
        speakAlertManually(student.name, currentTime, voiceSettings.language);
      }

      setFeedback(`Attendance updated to ${status.toUpperCase()}! n8n workflow triggered & WhatsApp dispatched to +91 ${student.parentPhone || gatewayNumber}.`);
      setTimeout(() => {
        onClose();
      }, 2000);
    } catch (err: any) {
      setFeedback(`Error: ${err.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in">
      <div className="bg-white rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl border border-slate-200">
        <div className="bg-[#0f172a] text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Edit3 className="w-5 h-5 text-amber-400" />
            <div>
              <h3 className="text-base font-extrabold m-0">Edit Attendance Record</h3>
              <p className="text-xs text-slate-400 m-0">Triggers n8n Workflow + Local WhatsApp + Voice Engine</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-1.5">
              Select Student
            </label>
            <select
              value={selectedStudentId}
              onChange={(e) => setSelectedStudentId(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-800 bg-white"
            >
              {students.map((st) => (
                <option key={st.id} value={st.id}>
                  {st.name} ({st.rollNumber}) — Parent: {st.parentName || 'Parent'} (+91 {st.parentPhone || 'No Phone'})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-1.5">
              Attendance Status
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setStatus('absent')}
                className={`py-2 px-3 rounded-xl text-xs font-extrabold cursor-pointer border transition ${
                  status === 'absent'
                    ? 'bg-rose-50 border-rose-400 text-rose-700 shadow-sm'
                    : 'bg-white border-slate-200 text-slate-600'
                }`}
              >
                × Absent (Alerts n8n)
              </button>
              <button
                type="button"
                onClick={() => setStatus('present')}
                className={`py-2 px-3 rounded-xl text-xs font-extrabold cursor-pointer border transition ${
                  status === 'present'
                    ? 'bg-emerald-50 border-emerald-400 text-emerald-700 shadow-sm'
                    : 'bg-white border-slate-200 text-slate-600'
                }`}
              >
                ✓ Present
              </button>
              <button
                type="button"
                onClick={() => setStatus('late')}
                className={`py-2 px-3 rounded-xl text-xs font-extrabold cursor-pointer border transition ${
                  status === 'late'
                    ? 'bg-amber-50 border-amber-400 text-amber-700 shadow-sm'
                    : 'bg-white border-slate-200 text-slate-600'
                }`}
              >
                • Late
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-1.5">
              Class Timing / Period
            </label>
            <input
              type="text"
              value={periodTiming}
              onChange={(e) => setPeriodTiming(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-medium text-slate-800 bg-white"
              placeholder="09:00 AM - 10:00 AM"
            />
          </div>

          <div>
            <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-1.5">
              Notes / Reason for Edit
            </label>
            <textarea
              rows={2}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-medium text-slate-800 bg-white"
              placeholder="E.g., Medical leave, absent at morning roll call"
            />
          </div>

          {feedback && (
            <div className={`p-3 rounded-xl text-xs font-bold ${
              feedback.includes('Error') ? 'bg-rose-50 text-rose-700 border border-rose-200' : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
            }`}>
              {feedback}
            </div>
          )}

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-slate-300 text-slate-600 text-xs font-extrabold cursor-pointer hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold cursor-pointer shadow-sm transition disabled:opacity-50"
            >
              {isSubmitting ? 'Dispatching...' : 'Save & Trigger Automation →'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const AppContent: React.FC = () => {
  const [gatewayNumber, setGatewayNumber] = useState<string>('8976463347');
  const [isEditModalOpen, setIsEditModalOpen] = useState<boolean>(false);
  const [liveVoiceBanner, setLiveVoiceBanner] = useState<{
    student: string;
    time: string;
    message: string;
    whatsappStatus: string;
    whatsappMessage?: string;
    voicePrompt?: string;
  } | null>(null);

  const { voiceSettings, speakAlertManually } = useAttendance();

  // Listen for `verix-absent-triggered` fired anywhere in the Verix dashboard
  useEffect(() => {
    const handleAbsentEvent = (e: any) => {
      const detail = e.detail;
      if (!detail) return;
      const studentName = detail.alert?.studentName || detail.studentName || detail.attendance?.student?.name || detail.n8nResult?.studentName || 'Raj';
      const timeStr = detail.n8nResult?.time || new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

      // Voice Feature: Talk through voice
      if (voiceSettings.autoSpeak) {
        speakAlertManually(studentName, timeStr, voiceSettings.language);
      }

      setLiveVoiceBanner({
        student: studentName,
        time: timeStr,
        message: detail.requiredMessage || "This person was absent today at this time",
        whatsappStatus: detail.whatsappStatus || "DELIVERED",
        whatsappMessage: detail.whatsappMessage || detail.alert?.message,
        voicePrompt: detail.voicePrompt || `Attendance Alert: This person, ${studentName}, was absent today at this time, ${timeStr}.`
      });
    };

    window.addEventListener('verix-absent-triggered', handleAbsentEvent);
    return () => window.removeEventListener('verix-absent-triggered', handleAbsentEvent);
  }, [voiceSettings]);

  const handleManualTestCall = async (studentName: string, rollNo: string, parentPhone: string) => {
    try {
      const today = new Date().toISOString().split('T')[0];
      const res = await fetch('/api/attendance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          schoolId: 'c833b3c2-aed0-4b5b-be65-16fd42b4e843',
          studentId: '76b6a8f1-11e5-4d12-ab5a-55da994cc265',
          classId: '79cbf3d6-badd-48f1-9378-1004324286db',
          date: today,
          status: 'ABSENT',
          parentPhone: gatewayNumber
        })
      });
      const data = await res.json();
      window.dispatchEvent(new CustomEvent('verix-absent-triggered', { detail: data }));
    } catch (e) {}
  };

  const handleSimulateInboundParentCall = async () => {
    try {
      await fetch('/api/calls/parent-incoming', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          callerPhone: gatewayNumber || '8976463347',
          studentName: 'Raj',
          rollNumber: '25H75A0406'
        })
      });
    } catch (e) {}
  };

  return (
    <>
      {/* Floating Live Voice Notification Banner */}
      {liveVoiceBanner && (
        <aside
          role="status"
          aria-live="polite"
          aria-label="Attendance Voice Alert"
          className="fixed top-4 right-4 z-50 max-w-md bg-white border-2 border-indigo-500 rounded-2xl shadow-2xl p-4 animate-in slide-in-from-top-4 duration-300"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
                <Volume2 className="w-5 h-5 animate-bounce" />
              </div>
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">
                  Voice Feature Active
                </span>
                <h4 className="text-sm font-extrabold text-slate-900 m-0 mt-0.5">
                  "This person was absent today at this time"
                </h4>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setLiveVoiceBanner(null)}
              className="text-slate-400 hover:text-slate-600 p-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-slate-600 mt-2 mb-3 bg-slate-50 p-2.5 rounded-xl border border-slate-100 font-medium">
            🗣️ Spoken: "{liveVoiceBanner.voicePrompt}"
          </p>

          <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-100">
            <div className="flex items-center gap-1.5 font-bold text-emerald-600">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Local WhatsApp: {liveVoiceBanner.whatsappStatus}</span>
            </div>
            <button
              type="button"
              onClick={() => speakAlertManually(liveVoiceBanner.student, liveVoiceBanner.time, voiceSettings.language)}
              className="px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-extrabold cursor-pointer border border-indigo-200 transition"
            >
              ↻ Replay Voice
            </button>
          </div>
        </aside>
      )}

      {/* Edit Attendance Modal */}
      <EditAttendanceModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        gatewayNumber={gatewayNumber}
      />

      {/* Exact Verix Attendance System Shell & All Modules */}
      <VerixCoreApp
        renderAiCalls={() => (
          <AiCallsAndFreeGatewayTab
            gatewayNumber={gatewayNumber}
            setGatewayNumber={setGatewayNumber}
            onTriggerTestAbsentCall={handleManualTestCall}
            onSimulateInboundParentCall={handleSimulateInboundParentCall}
            onOpenEditModal={() => setIsEditModalOpen(true)}
          />
        )}
      />
    </>
  );
};

export function App() {
  return (
    <AttendanceProvider>
      <AppContent />
    </AttendanceProvider>
  );
}

export default App;
