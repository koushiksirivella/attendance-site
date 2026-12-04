import { useState } from 'react';
import { useAttendance } from '../../context/AttendanceContext';
import {
  Zap,
  Server,
  Copy,
  Check,
  ExternalLink,
  Play,
  MessageSquare,
  X,
  Code2,
  Terminal,
} from 'lucide-react';
import { N8N_WORKFLOW_TEMPLATE, dispatchAlertToN8n } from '../../services/n8nService';

interface N8nHubModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const N8nHubModal: React.FC<N8nHubModalProps> = ({ isOpen, onClose }) => {
  const { n8nConfig, setN8nConfig, testN8nConnection, students } = useAttendance();
  const [copied, setCopied] = useState(false);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'guide' | 'workflow' | 'test'>('guide');

  if (!isOpen) return null;

  const handleCopyWorkflow = () => {
    navigator.clipboard.writeText(JSON.stringify(N8N_WORKFLOW_TEMPLATE, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handlePingN8n = async () => {
    setTesting(true);
    setTestResult(null);
    try {
      const isOnline = await testN8nConnection();
      if (isOnline) {
        setTestResult('SUCCESS: n8n is actively responding on http://localhost:5678!');
      } else {
        setTestResult('STANDBY: n8n is not running on port 5678 yet. Follow the steps below to start it.');
      }
    } catch (e: any) {
      setTestResult('Error checking n8n: ' + e.message);
    } finally {
      setTesting(false);
    }
  };

  const handleTriggerTestWebhook = async () => {
    setTesting(true);
    setTestResult(null);
    const raj = students.find(s => s.rollNumber === '24ECE101') || students[0];

    try {
      const res = await dispatchAlertToN8n(n8nConfig.webhookUrl, {
        studentId: raj.id,
        studentName: raj.name,
        rollNumber: raj.rollNumber,
        branch: raj.branch,
        section: raj.section,
        date: new Date().toISOString().split('T')[0],
        periodName: 'Period 1 (Morning)',
        periodTiming: '09:00 AM - 10:00 AM',
        parentName: raj.parentName,
        parentPhone: raj.parentPhone,
        teluguScript: `నమస్కారం అండి. మీ కుమారుడు ${raj.name} (రోల్: ${raj.rollNumber}) ఈరోజు క్లాసుకు హాజరుకాలేదు.`,
        englishScript: `Your ward ${raj.name} (${raj.rollNumber}) is absent today.`,
        smsMessage: `URGENT ALERT: Your ward ${raj.name} (${raj.rollNumber}) was marked ABSENT today.`,
        source: 'attendance_site',
        timestamp: new Date().toISOString(),
      });

      if (res.success) {
        setTestResult(`Webhook Triggered! n8n responded: ${JSON.stringify(res)}`);
      } else {
        setTestResult(`Webhook attempt completed. Result: ${res.message}. (Make sure your n8n workflow has the Webhook node active listening at ${n8nConfig.webhookUrl})`);
      }
    } catch (err: any) {
      setTestResult('Dispatch failed: ' + err.message);
    } finally {
      setTesting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in">
      <div className="bg-white rounded-3xl w-full max-w-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh] border border-slate-200">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-600 via-amber-600 to-indigo-700 p-6 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold">n8n Local Automation Engine Hub</h3>
                <span className="text-[11px] bg-white/25 px-2.5 py-0.5 rounded-full font-mono uppercase tracking-wider font-semibold">
                  100% Free & Self-Hosted
                </span>
              </div>
              <p className="text-xs text-orange-100 mt-0.5">
                Automated Absent Calls & WhatsApp/SMS dispatch orchestrated on your laptop (localhost:5678)
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Status Bar */}
        <div className="bg-slate-50 px-6 py-3 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <Server className="w-4 h-4 text-slate-500" />
            <span className="text-slate-600 font-medium">Local n8n Status:</span>
            {n8nConfig.isOnline ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-semibold text-[11px]">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Active on localhost:5678
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 font-medium text-[11px]">
                <span className="w-2 h-2 rounded-full bg-amber-500" />
                Standby (Ready to connect)
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePingN8n}
              disabled={testing}
              className="px-3 py-1 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg text-slate-700 font-medium text-xs flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              <Play className="w-3 h-3 text-orange-500" /> Ping n8n Port 5678
            </button>

            <a
              href="http://localhost:5678"
              target="_blank"
              rel="noreferrer"
              className="px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium text-xs flex items-center gap-1.5 cursor-pointer"
            >
              Open n8n UI <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="flex border-b border-slate-200 px-6 bg-white gap-4 text-sm font-medium">
          <button
            onClick={() => setActiveTab('guide')}
            className={`py-3 border-b-2 transition-colors cursor-pointer ${
              activeTab === 'guide'
                ? 'border-orange-500 text-orange-600 font-semibold'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            1. Setup Guide & How It Works
          </button>
          <button
            onClick={() => setActiveTab('workflow')}
            className={`py-3 border-b-2 transition-colors cursor-pointer ${
              activeTab === 'workflow'
                ? 'border-orange-500 text-orange-600 font-semibold'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            2. n8n Ready-to-Use Workflow JSON
          </button>
          <button
            onClick={() => setActiveTab('test')}
            className={`py-3 border-b-2 transition-colors cursor-pointer ${
              activeTab === 'test'
                ? 'border-orange-500 text-orange-600 font-semibold'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            3. Webhook Live Test
          </button>
        </div>

        {/* Content Area */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-slate-700 text-sm">
          {activeTab === 'guide' && (
            <div className="space-y-6">
              {/* Step 1 */}
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 font-bold flex items-center justify-center shrink-0 text-sm">
                  1
                </div>
                <div className="space-y-2 flex-1">
                  <h4 className="font-semibold text-slate-900 text-base">How to start n8n on your laptop for free</h4>
                  <p className="text-slate-600 text-xs leading-relaxed">
                    n8n runs locally right on your computer. Open a terminal or PowerShell window and run:
                  </p>
                  <div className="bg-slate-900 text-emerald-400 p-3 rounded-xl font-mono text-xs flex items-center justify-between">
                    <code>npx n8n</code>
                    <span className="text-[11px] text-slate-400">or: npm install -g n8n && n8n</span>
                  </div>
                  <p className="text-slate-500 text-xs">
                    Once started, n8n will open in your browser at <strong>http://localhost:5678</strong>.
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 font-bold flex items-center justify-center shrink-0 text-sm">
                  2
                </div>
                <div className="space-y-2 flex-1">
                  <h4 className="font-semibold text-slate-900 text-base">How n8n sends messages for FREE</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 space-y-1">
                      <div className="flex items-center gap-1.5 font-semibold text-slate-900">
                        <MessageSquare className="w-4 h-4 text-emerald-600" />
                        <span>WhatsApp (100% Free via QR Code)</span>
                      </div>
                      <p className="text-slate-600 leading-relaxed">
                        Connect personal WhatsApp using <strong>Evolution API</strong> or <strong>WhatsApp Web.js</strong>. n8n sends instant messages straight from your phone with <strong>zero per-message costs</strong>!
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 space-y-1">
                      <div className="flex items-center gap-1.5 font-semibold text-slate-900">
                        <Zap className="w-4 h-4 text-blue-600" />
                        <span>Telegram Bot (100% Free)</span>
                      </div>
                      <p className="text-slate-600 leading-relaxed">
                        Create a free Telegram Bot via <code>@BotFather</code>. n8n sends unlimited instant alerts, roll numbers, and parent action buttons with zero costs.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 font-bold flex items-center justify-center shrink-0 text-sm">
                  3
                </div>
                <div className="space-y-2 flex-1">
                  <h4 className="font-semibold text-slate-900 text-base">How n8n triggers the Telugu AI Voice Call</h4>
                  <p className="text-slate-600 text-xs leading-relaxed">
                    When a student is marked absent, this attendance app sends the exact Telugu speech script to n8n.
                    n8n triggers an outbound call using one of three options:
                  </p>
                  <ul className="list-disc pl-5 text-xs space-y-1.5 text-slate-600">
                    <li>
                      <strong>Twilio Free Trial / Exotel</strong>: Uses TwiML <code>&lt;Say language="te-IN"&gt;</code> to speak Telugu natively over cell networks. Twilio gives <strong>\$15 free credit</strong> on signup!
                    </li>
                    <li>
                      <strong>Bolna AI / Vapi AI</strong>: Indian voice conversational AI agent that can converse in Telugu and ask the parent why the student is absent.
                    </li>
                    <li>
                      <strong>Built-in Web Audio Simulator</strong>: Works out-of-the-box right in this app with Web Speech Synthesis for zero-cost demos!
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'workflow' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-slate-900">Pre-Configured Workflow JSON</h4>
                  <p className="text-xs text-slate-500">
                    Import this directly into n8n: <em>n8n &gt; Add Workflow &gt; Import from File / Paste JSON</em>
                  </p>
                </div>

                <button
                  onClick={handleCopyWorkflow}
                  className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-md shadow-orange-500/20 transition-all cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-200" /> Copied to Clipboard!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" /> Copy Workflow JSON
                    </>
                  )}
                </button>
              </div>

              <div className="bg-slate-900 rounded-2xl p-4 font-mono text-xs text-slate-300 max-h-72 overflow-y-auto border border-slate-800">
                <pre>{JSON.stringify(N8N_WORKFLOW_TEMPLATE, null, 2)}</pre>
              </div>

              <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-800 flex items-start gap-2">
                <Code2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>
                  The file is also saved locally as <strong><code>n8n-attendance-alert-workflow.json</code></strong> in this project root for 1-click import.
                </span>
              </div>
            </div>
          )}

          {activeTab === 'test' && (
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-slate-900">Webhook Connection Tester</h4>
                <p className="text-xs text-slate-500">
                  Send a live test payload to your local n8n instance to verify the connection.
                </p>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-700">n8n Webhook Target URL</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={n8nConfig.webhookUrl}
                    onChange={(e) => setN8nConfig(prev => ({ ...prev, webhookUrl: e.target.value }))}
                    className="flex-1 px-3 py-2 border border-slate-300 rounded-xl text-xs font-mono focus:outline-none focus:ring-2 focus:ring-orange-500"
                    placeholder="http://localhost:5678/webhook/absent-alert"
                  />
                  <button
                    onClick={handleTriggerTestWebhook}
                    disabled={testing}
                    className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    <Play className="w-3.5 h-3.5" /> Dispatch Test Event
                  </button>
                </div>
              </div>

              {testResult && (
                <div className="p-4 bg-slate-900 text-emerald-400 rounded-2xl font-mono text-xs border border-slate-800 break-all">
                  <div className="flex items-center gap-1.5 text-slate-400 mb-1">
                    <Terminal className="w-3.5 h-3.5" /> Test Dispatch Log:
                  </div>
                  {testResult}
                </div>
              )}

              <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-2 text-xs">
                <p className="font-semibold text-slate-800">Sample Test Payload Sent to n8n:</p>
                <pre className="bg-white p-3 rounded-xl border border-slate-200 font-mono text-[11px] text-slate-600">
{`{
  "studentName": "Raj Kumar",
  "rollNumber": "24ECE101",
  "parentPhone": "9390472505",
  "branch": "ECE",
  "section": "A",
  "periodName": "Period 1 (Morning)",
  "periodTiming": "09:00 AM - 10:00 AM",
  "teluguScript": "నమస్కారం అండి. మీ అబ్బాయి రాజ్ కుమార్ (24ECE101) ఈరోజు క్లాసుకు హాజరుకాలేదు..."
}`}
                </pre>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <span>Understone College Automation Engine</span>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-xl font-medium cursor-pointer"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
