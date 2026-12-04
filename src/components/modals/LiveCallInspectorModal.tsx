import React, { useState } from 'react';
import { useAttendance } from '../../context/AttendanceContext';
import {
  Phone,
  PhoneOff,
  Volume2,
  Mic,
  CheckCircle2,
  Clock,
  Send,
  X,
  Radio,
} from 'lucide-react';
import { speakTeluguMessage } from '../../services/voiceCallService';

export const LiveCallInspectorModal: React.FC = () => {
  const { inspectingCall, setInspectingCall, refreshBackendData } = useAttendance();
  const [customReply, setCustomReply] = useState('');
  const [isSpeakingAloud, setIsSpeakingAloud] = useState(false);

  if (!inspectingCall) return null;

  const handlePlayAudio = () => {
    if (inspectingCall.turns.length === 0) return;
    const latestTurn = inspectingCall.turns[inspectingCall.turns.length - 1];
    setIsSpeakingAloud(true);
    speakTeluguMessage(
      latestTurn.teluguText,
      () => setIsSpeakingAloud(true),
      () => setIsSpeakingAloud(false),
      () => setIsSpeakingAloud(false)
    );
  };

  const handleRespond = async (scenarioKey: string) => {
    try {
      await fetch('/api/calls/respond', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          callId: inspectingCall.id,
          scenarioKey,
        }),
      });
      await refreshBackendData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleCustomSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customReply.trim()) return;
    try {
      await fetch('/api/calls/respond', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          callId: inspectingCall.id,
          customText: customReply,
        }),
      });
      setCustomReply('');
      await refreshBackendData();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in">
      <div className="bg-white rounded-3xl border border-slate-200 w-full max-w-lg overflow-hidden shadow-2xl flex flex-col text-slate-800 max-h-[90vh]">
        
        {/* Top Header (Clean White & Soft Blue) */}
        <div className="bg-slate-50 p-5 border-b border-slate-200 relative">
          <button
            onClick={() => setInspectingCall(null)}
            className="absolute right-4 top-4 p-1.5 rounded-full hover:bg-slate-200 text-slate-500 hover:text-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2 mb-2">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-ping" />
            <span className="text-xs font-bold text-blue-700 uppercase tracking-wider">
              Live Background Call Inspector
            </span>
          </div>

          <h3 className="text-lg font-bold text-slate-900">{inspectingCall.parentName}</h3>
          <p className="text-blue-600 font-mono text-sm font-semibold mt-0.5">
            +91 {inspectingCall.parentPhone}
          </p>
          <p className="text-xs text-slate-500 mt-1">
            Student: <strong>{inspectingCall.studentName}</strong> ({inspectingCall.rollNumber}) • {inspectingCall.className}
          </p>

          <div className="mt-3 flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200 flex items-center gap-1.5">
              <Radio className="w-3.5 h-3.5 text-blue-600" />
              Status: {inspectingCall.status.toUpperCase()}
            </span>

            <button
              onClick={handlePlayAudio}
              className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 transition-all cursor-pointer ${
                isSpeakingAloud ? 'bg-amber-100 text-amber-800 border border-amber-300 animate-pulse' : 'bg-slate-200 hover:bg-slate-300 text-slate-700'
              }`}
            >
              <Volume2 className="w-3 h-3" />
              <span>{isSpeakingAloud ? 'Speaking Telugu...' : 'Play Audio'}</span>
            </button>
          </div>
        </div>

        {/* Live Conversation Transcript */}
        <div className="p-5 overflow-y-auto flex-1 space-y-3 max-h-[350px]">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
            Real-time Telugu Conversation Turns:
          </span>

          <div className="space-y-3">
            {inspectingCall.turns.map(turn => {
              const isAi = turn.speaker === 'ai';
              return (
                <div key={turn.id} className={`flex flex-col ${isAi ? 'items-start' : 'items-end'}`}>
                  <span className={`text-[10px] font-bold mb-1 px-1 ${isAi ? 'text-blue-600' : 'text-slate-500'}`}>
                    {isAi ? '🤖 Smart Attendance AI' : '🗣️ Parent'} • {turn.timestamp}
                  </span>
                  <div
                    className={`max-w-[90%] p-3 rounded-2xl text-xs space-y-1 ${
                      isAi
                        ? 'bg-blue-50 text-slate-900 border border-blue-200/80 rounded-tl-none'
                        : 'bg-slate-100 text-slate-900 border border-slate-200 rounded-tr-none'
                    }`}
                  >
                    <p className="font-semibold leading-relaxed text-[13px]">{turn.teluguText}</p>
                    <p className="text-[11px] text-slate-500 border-t border-slate-200/60 pt-1 mt-1">
                      {turn.englishText}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive response options */}
          <div className="pt-3 border-t border-slate-100 space-y-2">
            <span className="text-xs font-bold text-slate-700 flex items-center gap-1">
              <Mic className="w-3.5 h-3.5 text-blue-600" />
              Inject Parent's Answer to AI:
            </span>

            <div className="grid grid-cols-2 gap-1.5">
              <button
                onClick={() => handleRespond('health')}
                className="p-2 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-left text-xs font-medium cursor-pointer"
              >
                🤒 Fever / Health issue
              </button>
              <button
                onClick={() => handleRespond('transit')}
                className="p-2 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-left text-xs font-medium cursor-pointer"
              >
                🚌 College Bus Missed
              </button>
              <button
                onClick={() => handleRespond('function')}
                className="p-2 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-left text-xs font-medium cursor-pointer"
              >
                🚗 Family Function
              </button>
              <button
                onClick={() => handleRespond('emergency')}
                className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 text-left text-xs font-medium cursor-pointer"
              >
                🚨 Left Home in Morning!
              </button>
            </div>

            <form onSubmit={handleCustomSubmit} className="flex items-center gap-2 pt-1">
              <input
                type="text"
                value={customReply}
                onChange={e => setCustomReply(e.target.value)}
                placeholder="Or type custom parent reply..."
                className="flex-1 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500"
              />
              <button
                type="submit"
                className="px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs flex items-center gap-1 cursor-pointer"
              >
                <Send className="w-3 h-3" /> Send
              </button>
            </form>
          </div>
        </div>

        {/* Footer */}
        <div className="p-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <span>Backend automated call handler</span>
          <button
            onClick={() => setInspectingCall(null)}
            className="px-4 py-1.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold cursor-pointer"
          >
            Close Inspector
          </button>
        </div>

      </div>
    </div>
  );
};
