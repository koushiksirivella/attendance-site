import React, { useState } from 'react';
import { useAttendance } from '../../context/AttendanceContext';
import type { ParentCallRecord } from '../../types';
import {
  MessageSquare,
  Volume2,
  Clock,
  Search,
  CheckCircle2,
  Download,
  PhoneCall,
  Radio,
  Sparkles,
} from 'lucide-react';
import { speakTeluguMessage } from '../../services/voiceCallService';

export const ConversationsPortal: React.FC = () => {
  const { parentConversations, activeBackgroundCalls, setInspectingCall } = useAttendance();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [selectedClass, setSelectedClass] = useState<string>('ALL');
  const [activePlaybackId, setActivePlaybackId] = useState<string | null>(null);
  const [selectedCallDetails, setSelectedCallDetails] = useState<ParentCallRecord | null>(
    parentConversations[0] || null
  );

  // Filter conversations
  const filtered = parentConversations.filter(rec => {
    const matchesSearch =
      rec.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rec.rollNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rec.parentPhone.includes(searchQuery) ||
      rec.reasonSummaryEnglish?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rec.reasonSummaryTelugu?.includes(searchQuery);

    const matchesCategory = selectedCategory === 'ALL' || rec.reasonCategory === selectedCategory;
    const matchesClass = selectedClass === 'ALL' || rec.className.toLowerCase().includes(selectedClass.toLowerCase());

    return matchesSearch && matchesCategory && matchesClass;
  });

  // Replay conversation audio aloud
  const handlePlayAudio = (record: ParentCallRecord) => {
    if (activePlaybackId === record.id) {
      window.speechSynthesis.cancel();
      setActivePlaybackId(null);
      return;
    }

    setActivePlaybackId(record.id);

    const playTurn = (index: number) => {
      if (index >= record.turns.length) {
        setActivePlaybackId(null);
        return;
      }
      const turn = record.turns[index];
      speakTeluguMessage(
        turn.teluguText,
        () => {},
        () => {
          setTimeout(() => playTurn(index + 1), 600);
        },
        () => setActivePlaybackId(null)
      );
    };

    playTurn(0);
  };

  const handleDownloadJSON = (record: ParentCallRecord) => {
    const blob = new Blob([JSON.stringify(record, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Parent_Conversation_${record.rollNumber}_${record.id}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const totalCalls = parentConversations.length;
  const healthCalls = parentConversations.filter(c => c.reasonCategory === 'health').length;
  const transitCalls = parentConversations.filter(c => c.reasonCategory === 'transit').length;
  const emergencyCalls = parentConversations.filter(c => c.reasonCategory === 'emergency').length;

  return (
    <div className="attendance-page">
      
      {/* Live Active Background Calls Banner (if any) */}
      {activeBackgroundCalls.length > 0 && (
        <div className="attendance-card toolbar-card" style={{ background: '#eff6ff', borderColor: '#bfdbfe', marginBottom: 18 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: '#2563eb', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Radio className="w-5 h-5 animate-spin" style={{ animationDuration: '3s' }} />
              </div>
              <div>
                <p style={{ margin: 0, fontWeight: 800, color: '#1e3a8a', fontSize: 13 }}>
                  {activeBackgroundCalls.length} Automated Call{activeBackgroundCalls.length > 1 ? 's' : ''} in Progress
                </p>
                <p style={{ margin: '3px 0 0', color: '#2563eb', fontSize: 11 }}>
                  AI is currently connected to parent: {activeBackgroundCalls[0].parentName} (+91 {activeBackgroundCalls[0].parentPhone})
                </p>
              </div>
            </div>

            <button
              onClick={() => setInspectingCall(activeBackgroundCalls[0])}
              className="primary-button"
              style={{ height: 36 }}
            >
              Open Live Call Inspector
            </button>
          </div>
        </div>
      )}

      {/* Verix Header */}
      <div className="attendance-header">
        <div>
          <div className="attendance-kicker">Voice Telephony Records</div>
          <h1 className="attendance-title">Parent Call Conversations</h1>
          <p className="attendance-subtitle">
            Every conversation between the College AI and parent is recorded, translated, and saved with audio playback.
          </p>
        </div>
        <div className="teacher-badge">
          <span style={{ color: '#2563eb' }}>●</span>
          <span>{totalCalls} Calls Archived</span>
        </div>
      </div>

      {/* Verix 4-Card Summary Grid */}
      <div className="summary-grid" style={{ gridTemplateColumns: 'repeat(4, minmax(130px, 1fr))', marginBottom: 18 }}>
        <div className="summary-card summary-total">
          <div className="summary-label">Total Calls</div>
          <div className="summary-value">{totalCalls}</div>
          <div className="summary-extra">Archived in Vault</div>
        </div>

        <div className="summary-card summary-present">
          <div className="summary-label">Medical Leave</div>
          <div className="summary-value">{healthCalls}</div>
          <div className="summary-extra">Fever / Illness</div>
        </div>

        <div className="summary-card summary-unmarked">
          <div className="summary-label">Transit Delay</div>
          <div className="summary-value">{transitCalls}</div>
          <div className="summary-extra">Bus / Train Delay</div>
        </div>

        <div className="summary-card summary-absent">
          <div className="summary-label">Emergency</div>
          <div className="summary-value">{emergencyCalls}</div>
          <div className="summary-extra">Escalated Alerts</div>
        </div>
      </div>

      {/* Main Content: Split View (List of Calls + Full Conversation View) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Left Column: Call Records List (5 Cols) */}
        <div className="lg:col-span-5 space-y-3">
          
          {/* Search & Filter */}
          <div className="bg-white border border-slate-200 rounded-xl p-3 flex items-center gap-2 shadow-xs">
            <div className="relative flex-1">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search student, roll no, or phone..."
                className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500"
              />
            </div>

            <select
              value={selectedClass}
              onChange={e => setSelectedClass(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700 focus:outline-none"
            >
              <option value="ALL">All Classes</option>
              <option value="BCA">BCA</option>
              <option value="ECE A">ECE A</option>
              <option value="ECE B">ECE B</option>
              <option value="ECE C">ECE C</option>
              <option value="CSE A">CSE A</option>
              <option value="CSE B">CSE B</option>
              <option value="IT">IT</option>
            </select>
          </div>

          {/* List Items */}
          <div className="space-y-2.5 max-h-[580px] overflow-y-auto pr-1">
            {filtered.length === 0 ? (
              <div className="p-8 text-center bg-white rounded-xl border border-slate-200 text-slate-500 text-xs">
                No recorded conversations match your filter.
              </div>
            ) : (
              filtered.map(record => {
                const isSelected = selectedCallDetails?.id === record.id;

                return (
                  <div
                    key={record.id}
                    onClick={() => setSelectedCallDetails(record)}
                    className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-blue-50/70 border-blue-400 shadow-xs'
                        : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/60'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900 text-xs">{record.studentName}</span>
                          <span className="px-1.5 py-0.2 rounded text-[10px] bg-slate-100 text-slate-700 font-mono">
                            {record.className}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 font-mono mt-0.5">
                          {record.rollNumber} • +91 {record.parentPhone}
                        </p>
                      </div>

                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-semibold uppercase ${
                          record.reasonCategory === 'emergency'
                            ? 'bg-rose-50 text-rose-700 border border-rose-200'
                            : record.reasonCategory === 'health'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-blue-50 text-blue-700 border border-blue-200'
                        }`}
                      >
                        {record.reasonCategory}
                      </span>
                    </div>

                    <p className="mt-2 text-xs text-slate-700 line-clamp-1 italic">
                      "{record.reasonSummaryTelugu}"
                    </p>

                    <div className="mt-2 flex items-center justify-between text-[10px] text-slate-500 border-t border-slate-100 pt-1.5">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {record.callTimestamp}
                      </span>
                      <span className="font-mono text-blue-600 font-semibold">{record.durationSeconds}s duration</span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right Column: Conversation Dialogue View (7 Cols) */}
        <div className="lg:col-span-7">
          {selectedCallDetails ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4 shadow-sm sticky top-20">
              
              {/* Header */}
              <div className="flex items-start justify-between border-b border-slate-100 pb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-slate-900 text-base">{selectedCallDetails.studentName}</h3>
                    <span className="px-2 py-0.5 rounded text-xs bg-blue-50 text-blue-700 font-semibold border border-blue-200">
                      {selectedCallDetails.className}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 font-mono mt-0.5">
                    Roll: {selectedCallDetails.rollNumber} • Parent: {selectedCallDetails.parentName} (+91 {selectedCallDetails.parentPhone})
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handlePlayAudio(selectedCallDetails)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                      activePlaybackId === selectedCallDetails.id
                        ? 'bg-amber-100 text-amber-800 border border-amber-300 animate-pulse'
                        : 'bg-blue-600 hover:bg-blue-700 text-white shadow-xs'
                    }`}
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>{activePlaybackId === selectedCallDetails.id ? 'Speaking...' : 'Play Audio'}</span>
                  </button>

                  <button
                    onClick={() => handleDownloadJSON(selectedCallDetails)}
                    className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 transition-colors"
                    title="Download JSON transcript"
                  >
                    <Download className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Recorded Reason Pill */}
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                <span className="text-[10px] font-bold text-blue-700 uppercase tracking-wider block mb-0.5">
                  Parent Reason Summary:
                </span>
                <p className="font-semibold text-slate-900">"{selectedCallDetails.reasonSummaryTelugu}"</p>
                <p className="text-slate-500 text-[11px] mt-0.5">{selectedCallDetails.reasonSummaryEnglish}</p>
              </div>

              {/* Turns Timeline */}
              <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
                {selectedCallDetails.turns.map(turn => {
                  const isAi = turn.speaker === 'ai';

                  return (
                    <div
                      key={turn.id}
                      className={`flex flex-col ${isAi ? 'items-start' : 'items-end'}`}
                    >
                      <span className={`text-[10px] font-bold mb-1 px-1 ${isAi ? 'text-blue-600' : 'text-slate-500'}`}>
                        {isAi ? '🤖 Smart Attendance AI (Telugu)' : '🗣️ Parent'} • {turn.timestamp}
                      </span>

                      <div
                        className={`max-w-[90%] p-3 rounded-xl text-xs space-y-1 ${
                          isAi
                            ? 'bg-blue-50 text-slate-900 border border-blue-200/90 rounded-tl-none'
                            : 'bg-slate-100 text-slate-900 border border-slate-200 rounded-tr-none'
                        }`}
                      >
                        <p className="font-semibold text-slate-900 leading-relaxed text-[13px]">
                          {turn.teluguText}
                        </p>
                        <p className="text-[11px] text-slate-500 border-t border-slate-200/60 pt-1 mt-1">
                          {turn.englishText}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                <span className="flex items-center gap-1.5 text-emerald-700 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Conversation Saved in Backend Database
                </span>
                <span className="font-mono text-slate-400">ID: {selectedCallDetails.id}</span>
              </div>

            </div>
          ) : (
            <div className="p-12 text-center bg-white rounded-2xl border border-slate-200 text-slate-500 text-xs">
              Select a conversation to view the full dialogue transcript.
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
