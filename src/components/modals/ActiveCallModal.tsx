import React, { useState } from 'react';
import { useAttendance } from '../../context/AttendanceContext';
import {
  Phone,
  PhoneOff,
  PhoneCall,
  Volume2,
  Mic,
  CheckCircle2,
  Clock,
  Send,
  SkipForward,
  Users,
} from 'lucide-react';
import { TELUGU_CONVERSATION_CHOICES } from '../../services/voiceCallService';

export const ActiveCallModal: React.FC = () => {
  const {
    activeCall,
    callQueue,
    endTeluguCall,
    answerCallAsParent,
    sendCustomParentMessage,
  } = useAttendance();

  const [customReply, setCustomReply] = useState('');

  if (!activeCall) return null;

  const formatSeconds = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customReply.trim()) return;
    sendCustomParentMessage(customReply, customReply);
    setCustomReply('');
  };

  const isQueued = (activeCall.queueTotal || 1) > 1;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-700/80 w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl flex flex-col text-white max-h-[90vh]">
        
        {/* Top Header: Calling Status & Recipient Info */}
        <div className="bg-slate-950 p-5 text-center border-b border-slate-800 relative">
          
          {/* Call Queue Status (if multiple students are absent) */}
          {isQueued && (
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/20 text-blue-300 border border-blue-500/30 mb-2.5">
              <Users className="w-3.5 h-3.5" />
              Calling Absent Parent {activeCall.queueIndex} of {activeCall.queueTotal}
            </div>
          )}

          <h3 className="text-lg font-bold text-white">{activeCall.student.parentName}</h3>
          <p className="text-blue-400 font-mono text-sm font-semibold mt-0.5">
            +91 {activeCall.student.parentPhone}
          </p>

          <p className="text-xs text-slate-400 mt-1">
            Student: <strong className="text-white">{activeCall.student.name}</strong> ({activeCall.student.rollNumber}) • {activeCall.className}
          </p>

          {/* Status Badge */}
          <div className="mt-3 flex items-center justify-center gap-2">
            {activeCall.status === 'dialing' && (
              <span className="inline-flex items-center gap-2 text-amber-400 text-xs font-semibold animate-pulse">
                <PhoneCall className="w-4 h-4 animate-bounce" /> Dialing Parent Mobile Number...
              </span>
            )}
            {activeCall.status === 'ringing' && (
              <span className="inline-flex items-center gap-2 text-sky-400 text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping" /> Ringing... (Parent phone is ringing)
              </span>
            )}
            {activeCall.status === 'connected' && (
              <span className="inline-flex items-center gap-2 text-emerald-400 text-xs font-semibold">
                <CheckCircle2 className="w-4 h-4" /> Parent Connected • Voice Line Active
              </span>
            )}
            {activeCall.status === 'speaking' && (
              <span className="inline-flex items-center gap-2 text-blue-400 text-xs font-semibold">
                <Volume2 className="w-4 h-4 animate-pulse" /> AI Speaking in Telugu...
              </span>
            )}
            {activeCall.status === 'awaiting_response' && (
              <span className="inline-flex items-center gap-2 text-amber-300 text-xs font-semibold animate-pulse">
                <Mic className="w-4 h-4" /> Awaiting Parent's Response in Telugu
              </span>
            )}
            {activeCall.status === 'recorded' && (
              <span className="inline-flex items-center gap-2 text-emerald-400 text-xs font-semibold">
                <CheckCircle2 className="w-4 h-4" /> Conversation Saved in System!
              </span>
            )}
          </div>

          {/* Call Duration */}
          {(activeCall.status === 'connected' ||
            activeCall.status === 'speaking' ||
            activeCall.status === 'awaiting_response' ||
            activeCall.status === 'recorded') && (
            <div className="mt-2 text-xs font-mono text-slate-400 flex items-center justify-center gap-1">
              <Clock className="w-3 h-3 text-slate-400" /> Duration: {formatSeconds(activeCall.callDuration)}
            </div>
          )}
        </div>

        {/* Live Conversation Transcript Area */}
        <div className="p-5 overflow-y-auto flex-1 space-y-3.5 max-h-[340px]">
          
          {/* Conversation Turn Bubbles */}
          <div className="space-y-3">
            {activeCall.turns.map((turn: any) => {
              const isAi = turn.speaker === 'ai';
              return (
                <div
                  key={turn.id}
                  className={`flex flex-col ${isAi ? 'items-start' : 'items-end'}`}
                >
                  <div className="flex items-center gap-1 mb-1 px-1">
                    <span className={`text-[10px] font-bold uppercase tracking-wider ${isAi ? 'text-blue-400' : 'text-amber-300'}`}>
                      {isAi ? '🤖 Smart Attendance AI' : '🗣️ Parent'}
                    </span>
                    <span className="text-[10px] text-slate-500 font-mono">• {turn.timestamp}</span>
                  </div>

                  <div
                    className={`max-w-[92%] p-3 rounded-xl text-xs space-y-1 ${
                      isAi
                        ? 'bg-slate-800 text-white border border-slate-700 rounded-tl-none'
                        : 'bg-blue-950 text-white border border-blue-800 rounded-tr-none'
                    }`}
                  >
                    <p className="font-semibold text-slate-100 leading-relaxed text-[13px]">
                      {turn.teluguText}
                    </p>
                    <p className="text-[11px] text-slate-400 border-t border-slate-700/60 pt-1 mt-1">
                      {turn.englishText}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Parent Response Interactive Panel */}
          {(activeCall.status === 'awaiting_response' || activeCall.status === 'speaking' || activeCall.status === 'connected') && (
            <div className="mt-3 pt-3 border-t border-slate-800 space-y-2 animate-in fade-in">
              <span className="text-xs font-bold text-amber-300 flex items-center gap-1">
                <Mic className="w-3.5 h-3.5 animate-pulse" />
                Select Parent's Answer (Telugu):
              </span>

              <div className="grid grid-cols-1 gap-1.5">
                {TELUGU_CONVERSATION_CHOICES.map(choice => (
                  <button
                    key={choice.key}
                    onClick={() => answerCallAsParent(choice)}
                    className="w-full text-left p-2.5 rounded-xl bg-slate-800 hover:bg-slate-750 border border-slate-700 hover:border-blue-500 transition-all text-xs flex items-center justify-between group cursor-pointer"
                  >
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-1.5">
                        <span className="text-sm">{choice.icon}</span>
                        <p className="font-bold text-slate-100 group-hover:text-blue-300">
                          {choice.teluguPrompt}
                        </p>
                      </div>
                      <p className="text-[11px] text-slate-400 pl-5">{choice.englishPrompt}</p>
                    </div>

                    <span className="px-2 py-0.5 bg-slate-700 group-hover:bg-blue-600 rounded text-[10px] font-bold text-slate-300 group-hover:text-white shrink-0">
                      Key {choice.key}
                    </span>
                  </button>
                ))}
              </div>

              {/* Custom Speech or Text reply */}
              <form onSubmit={handleCustomSubmit} className="flex items-center gap-2 pt-1.5">
                <input
                  type="text"
                  value={customReply}
                  onChange={e => setCustomReply(e.target.value)}
                  placeholder="Or enter custom parent reason..."
                  className="flex-1 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
                <button
                  type="submit"
                  className="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs flex items-center gap-1 cursor-pointer"
                >
                  <Send className="w-3 h-3" /> Speak
                </button>
              </form>
            </div>
          )}

          {activeCall.status === 'recorded' && (
            <div className="p-3.5 bg-emerald-950/60 border border-emerald-500/40 rounded-xl text-center space-y-1">
              <CheckCircle2 className="w-6 h-6 text-emerald-400 mx-auto" />
              <p className="text-xs font-bold text-emerald-200">Reason Recorded Successfully!</p>
              <p className="text-[11px] text-slate-300">
                {isQueued && activeCall.queueIndex! < activeCall.queueTotal!
                  ? `Proceeding to next absent parent (${activeCall.queueIndex! + 1} of ${activeCall.queueTotal})...`
                  : 'Call session completed and saved to Parent Call Records.'}
              </p>
            </div>
          )}
        </div>

        {/* Footer: Controls */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between">
          <div className="text-xs text-slate-400">
            {callQueue.length > 0 ? (
              <span>Next: <strong className="text-white">{callQueue[0].name}</strong></span>
            ) : (
              <span>Line: <strong className="text-blue-400 font-mono">+91 {activeCall.student.parentPhone}</strong></span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {callQueue.length > 0 && (
              <button
                onClick={() => endTeluguCall(false)}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium text-xs flex items-center gap-1 cursor-pointer"
                title="Skip to next parent in queue"
              >
                <SkipForward className="w-3.5 h-3.5" /> Skip
              </button>
            )}

            <button
              onClick={() => endTeluguCall(true)}
              className="px-4 py-1.5 rounded-lg bg-red-600 hover:bg-red-500 text-white font-semibold text-xs flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <PhoneOff className="w-3.5 h-3.5" /> End Call
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
