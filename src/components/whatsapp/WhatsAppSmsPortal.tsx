import React, { useState } from 'react';
import { useAttendance } from '../../context/AttendanceContext';
import {
  MessageSquare,
  Send,
  Phone,
  CheckCircle2,
  ExternalLink,
  Copy,
  Check,
  Search,
  Clock,
  Sparkles,
  Zap,
} from 'lucide-react';
import { sendWhatsAppMessage, OPENWA_CONFIG } from '../../services/openwaService';

export const WhatsAppSmsPortal: React.FC = () => {
  const { absentAlertLogs, students, masterPhone, shouldCallParent, setShouldCallParent, openwaOnline } = useAttendance();
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [sendingTest, setSendingTest] = useState(false);
  const [testResult, setTestResult] = useState<string | null>(null);

  const raj = students.find(s => s.rollNumber === '24ECE101') || students[0];
  const relation = raj.gender === 'female' ? 'daughter' : 'son';
  const today = new Date().toISOString().split('T')[0];
  const testMessage = `Your ${relation} ${raj.name} is absent today, ${today}.`;

  const handleCopyMessage = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const generateWhatsAppLink = (phone: string, text: string) => {
    const cleanDigits = phone.replace(/\D/g, '');
    const fullPhone = cleanDigits.length === 10 ? `91${cleanDigits}` : cleanDigits;
    return `https://wa.me/${fullPhone}?text=${encodeURIComponent(text)}`;
  };

  const handleDirectOpenWATest = async () => {
    setSendingTest(true);
    setTestResult(null);
    try {
      const res = await sendWhatsAppMessage(masterPhone || raj.parentPhone, testMessage);
      if (res.success) {
        setTestResult(`Delivered! Message ID: ${res.messageId || 'OK'} sent via OpenWA API to +91 ${masterPhone || raj.parentPhone}`);
      } else {
        setTestResult(`Gateway notice: ${res.error || res.status}. Direct WhatsApp link ready below.`);
      }
    } catch (e: any) {
      setTestResult(`Error: ${e.message}`);
    } finally {
      setSendingTest(false);
    }
  };

  const filteredLogs = absentAlertLogs.filter(log =>
    (log.studentName || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
    (log.rollNumber || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
    (log.parentPhone || '').includes(searchQuery)
  );

  return (
    <div className="attendance-page">
      
      {/* Verix Header */}
      <div className="attendance-header">
        <div>
          <div className="attendance-kicker">Notifications & Gateway</div>
          <h1 className="attendance-title">WhatsApp & SMS Gateway</h1>
          <p className="attendance-subtitle">
            Automated alerts dispatched to parent mobile numbers immediately when students are marked absent.
          </p>
        </div>

        {/* Actions Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button
            type="button"
            onClick={() => setShouldCallParent(!shouldCallParent)}
            className="secondary-button"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              background: shouldCallParent ? '#eff6ff' : '#f8fafc',
              borderColor: shouldCallParent ? '#3b82f6' : '#cbd5e1',
              color: shouldCallParent ? '#1d4ed8' : '#64748b',
              fontWeight: 700,
            }}
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Call Option: {shouldCallParent ? 'ON (Voice Call Active)' : 'OFF (Message Only)'}</span>
          </button>

          <button
            onClick={handleDirectOpenWATest}
            disabled={sendingTest}
            className="primary-button"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#16a34a' }}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>{sendingTest ? 'Sending via OpenWA...' : `Send Test WhatsApp (${masterPhone || raj.parentPhone})`}</span>
          </button>
        </div>
      </div>

      {testResult && (
        <div style={{ padding: '10px 16px', background: '#ecfdf5', border: '1px solid #a7f3d0', borderRadius: 12, color: '#065f46', fontSize: 12, fontWeight: 600 }}>
          {testResult}
        </div>
      )}

      {/* Gateway & Status Panel */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              Local WhatsApp Gateway (OpenWA Port 2785)
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] bg-slate-100 text-slate-700 px-2.5 py-1 rounded font-mono">
              API Key: owa_k1_60f6...0251
            </span>
            <span className={`text-[11px] px-2.5 py-1 rounded font-bold ${openwaOnline ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
              {openwaOnline ? 'CONNECTED' : 'STANDBY'}
            </span>
          </div>
        </div>
        <p className="text-xs text-slate-600">
          Directly connected through your local WhatsApp instance at <code>http://localhost:2785</code>. Automated absent notifications format as <em>"Your son or daughter [name] is absent today, [date]"</em> and dispatch instantly upon clicking Absent.
        </p>
      </div>

      {/* Message Template Showcase */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* WhatsApp Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <span className="text-xs font-bold text-emerald-700 flex items-center gap-1.5 uppercase tracking-wider">
              <MessageSquare className="w-4 h-4 text-emerald-600" />
              Official WhatsApp Message Format (User Specified)
            </span>
            <span className="text-[10px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded font-mono">
              Direct OpenWA API
            </span>
          </div>

          <div className="bg-emerald-50/50 border border-emerald-100 rounded-xl p-3.5 text-xs text-slate-800 space-y-2 font-sans">
            <p className="font-bold text-emerald-900">🔔 MIC COLLEGE OF TECHNOLOGY - ATTENDANCE NOTIFICATION</p>
            <p className="text-emerald-950 font-semibold text-sm">
              Your son or daughter Raj is absent today, {today}.
            </p>
            <p className="text-slate-600 text-[11px]">
              Period 1 (09:00 AM - 10:00 AM), Class ECE-A.
            </p>
            <p className="text-slate-600 text-[11px]">
              {shouldCallParent ? '📞 Automated Telugu AI Phone Call is connecting to your registered phone.' : '🔇 Phone call is muted (Option OFF).'}
            </p>
            <p className="text-[10px] text-slate-500 pt-1 border-t border-emerald-100">
              MIC College Admin & Attendance Council
            </p>
          </div>
        </div>

        {/* Telugu Voice Script Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <span className="text-xs font-bold text-indigo-700 flex items-center gap-1.5 uppercase tracking-wider">
              <Phone className="w-4 h-4 text-indigo-600" />
              Telugu AI Voice Script (Audio Call)
            </span>
            <span className="text-[10px] bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded font-mono">
              TTS Synthesized
            </span>
          </div>

          <div className="bg-indigo-50/50 border border-indigo-100 rounded-xl p-3.5 text-xs text-slate-800 space-y-2 font-sans">
            <p className="font-bold text-indigo-900">🎙️ MIC కాలేజ్ ఆఫ్ టెక్నాలజీ (MIC College of Technology - AI Voice Script)</p>
            <p className="text-indigo-950 font-medium">
              "నమస్కారం అండి, మేము MIC కాలేజ్ ఆఫ్ టెక్నాలజీ నుండి మాట్లాడుతున్నాము. ఈరోజు మీ అబ్బాయి/అమ్మాయి Raj ({today}) కళాశాలకు హాజరుకాలేదు. కారణం చెప్పగలరా అండి?"
            </p>
            <div className="pt-2 border-t border-indigo-100 flex items-center justify-between text-[11px] text-slate-500">
              <span>Status: {shouldCallParent ? '🟢 Voice Call Active' : '⚪ Voice Call Muted'}</span>
              <span className="text-indigo-600 font-semibold">Web Audio & Conversational AI</span>
            </div>
          </div>
        </div>

      </div>

      {/* Dispatched Logs Table */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
        
        <div className="p-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
            <Clock className="w-4 h-4 text-slate-500" />
            Outbound Alert Audit Logs ({filteredLogs.length} Records)
          </h3>

          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search phone or student..."
              className="pl-7 pr-3 py-1 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 w-44"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200 text-slate-500 font-semibold uppercase text-[11px]">
                <th className="py-3 px-4 sm:px-6">Timestamp</th>
                <th className="py-3 px-4">Student & Roll No</th>
                <th className="py-3 px-4">Parent Phone</th>
                <th className="py-3 px-4">Voice Call Option</th>
                <th className="py-3 px-4">Message Dispatched</th>
                <th className="py-3 px-4 text-right sm:pr-6">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-400">
                    No absent alerts logged yet. Go to Daily Attendance and click "Absent" to trigger the automation!
                  </td>
                </tr>
              ) : (
                filteredLogs.map((log: any) => {
                  const logMessage = log.smsMessage || log.message || `Your ward ${log.studentName} is absent today.`;
                  return (
                    <tr key={log.id} className="hover:bg-slate-50/60 transition-colors">
                      <td className="py-3 px-4 sm:px-6 font-mono text-slate-500">{log.timestamp}</td>
                      
                      <td className="py-3 px-4">
                        <span className="font-semibold text-slate-900">{log.studentName}</span>
                        <span className="text-[11px] text-slate-500 ml-1.5 font-mono">({log.rollNumber})</span>
                      </td>

                      <td className="py-3 px-4 font-mono font-semibold text-blue-600">
                        +91 {log.parentPhone}
                      </td>

                      <td className="py-3 px-4">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${log.callStatus === 'skipped' ? 'bg-slate-100 text-slate-600 border-slate-200' : 'bg-indigo-50 text-indigo-700 border-indigo-200'}`}>
                          {log.callStatus === 'skipped' ? '🔇 Call Muted' : '📞 Call Initiated'}
                        </span>
                      </td>

                      <td className="py-3 px-4 text-slate-600 max-w-xs truncate" title={logMessage}>
                        {logMessage}
                      </td>

                      <td className="py-3 px-4 text-right sm:pr-6">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleCopyMessage(log.id, logMessage)}
                            className="p-1 rounded-lg hover:bg-slate-100 text-slate-500 transition-colors"
                            title="Copy message"
                          >
                            {copiedId === log.id ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                          </button>

                          <a
                            href={log.waLink || generateWhatsAppLink(log.parentPhone, logMessage)}
                            target="_blank"
                            rel="noreferrer"
                            className="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-semibold text-[11px] flex items-center gap-1 border border-emerald-200 cursor-pointer"
                          >
                            <ExternalLink className="w-3 h-3" /> WhatsApp
                          </a>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

      </div>

    </div>
  );
};
