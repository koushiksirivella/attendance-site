import React, { useState } from 'react';
import {
  Settings,
  Phone,
  MessageSquare,
  QrCode,
  Key,
  ShieldCheck,
  CheckCircle2,
  X,
  HelpCircle,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';

interface GatewaySettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GatewaySettingsModal: React.FC<GatewaySettingsModalProps> = ({ isOpen, onClose }) => {
  const [whatsappSenderNumber, setWhatsappSenderNumber] = useState('9848012345');
  const [callerIdNumber, setCallerIdNumber] = useState('9390472505');
  const [whatsappProvider, setWhatsappProvider] = useState<'evolution' | 'twilio' | 'direct'>('evolution');
  const [callingProvider, setCallingProvider] = useState<'browser' | 'twilio' | 'exotel'>('browser');
  const [twilioSid, setTwilioSid] = useState('');
  const [twilioToken, setTwilioToken] = useState('');
  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in">
      <div className="bg-white rounded-3xl border border-slate-200 w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col text-slate-800 max-h-[92vh]">
        
        {/* Header */}
        <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white">
              <Settings className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base">
                Gateway, Numbers & Telephony Configuration
              </h3>
              <p className="text-xs text-slate-500">
                Configure which phone numbers send the WhatsApp messages and make outbound AI voice calls
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-slate-200 text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSave} className="p-6 overflow-y-auto space-y-6 flex-1 text-xs">
          
          {/* Important Technical Note */}
          <div className="p-3.5 bg-blue-50 border border-blue-200 rounded-2xl flex items-start gap-2.5 text-slate-700">
            <HelpCircle className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-bold text-blue-900">How Numbers & Calls Work:</p>
              <p className="text-[11px] leading-relaxed">
                • <strong>WhatsApp Messages</strong> require a sender number (your mobile number or college WhatsApp number).<br />
                • <strong>Automated Voice Calls</strong> call the parent's actual mobile number via cellular network (Meta/WhatsApp does not support automated bot audio calls through WhatsApp API; real voice calls use cellular caller lines).
              </p>
            </div>
          </div>

          {/* Section 1: WhatsApp Configuration */}
          <div className="space-y-3 border-b border-slate-200 pb-5">
            <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-emerald-600" />
              1. WhatsApp Message Dispatcher
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">
                  College Sender WhatsApp Number
                </label>
                <div className="flex items-center gap-1.5">
                  <span className="px-2.5 py-2 bg-slate-100 border border-slate-200 rounded-xl text-slate-600 font-mono text-xs">
                    +91
                  </span>
                  <input
                    type="text"
                    value={whatsappSenderNumber}
                    onChange={e => setWhatsappSenderNumber(e.target.value)}
                    placeholder="Enter your WhatsApp number"
                    className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono text-xs text-slate-900 focus:outline-none focus:border-blue-500"
                  />
                </div>
                <span className="text-[10px] text-slate-400 mt-1 block">
                  The number from which parents receive the absence message
                </span>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">
                  WhatsApp Dispatch Method
                </label>
                <select
                  value={whatsappProvider}
                  onChange={e => setWhatsappProvider(e.target.value as any)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-blue-500"
                >
                  <option value="evolution">WhatsApp Web QR Code (100% Free - Evolution API)</option>
                  <option value="twilio">Twilio WhatsApp API</option>
                  <option value="direct">Direct 1-Click WhatsApp Link</option>
                </select>
                <span className="text-[10px] text-slate-400 mt-1 block">
                  {whatsappProvider === 'evolution'
                    ? 'Scan QR code once with your phone WhatsApp to send unlimited free messages'
                    : whatsappProvider === 'twilio'
                    ? 'Official business API via Twilio SID'
                    : 'Opens WhatsApp Web / Mobile app directly with prefilled message'}
                </span>
              </div>
            </div>
          </div>

          {/* Section 2: Outbound Voice Telephony Configuration */}
          <div className="space-y-3 border-b border-slate-200 pb-5">
            <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <Phone className="w-4 h-4 text-blue-600" />
              2. Outbound AI Voice Calling Gateway
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">
                  Outbound Caller ID (Caller Number)
                </label>
                <div className="flex items-center gap-1.5">
                  <span className="px-2.5 py-2 bg-slate-100 border border-slate-200 rounded-xl text-slate-600 font-mono text-xs">
                    +91
                  </span>
                  <input
                    type="text"
                    value={callerIdNumber}
                    onChange={e => setCallerIdNumber(e.target.value)}
                    placeholder="Enter caller phone number"
                    className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono text-xs text-slate-900 focus:outline-none focus:border-blue-500"
                  />
                </div>
                <span className="text-[10px] text-slate-400 mt-1 block">
                  The caller number that displays on parent's mobile screen
                </span>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">
                  Voice Calling Engine Provider
                </label>
                <select
                  value={callingProvider}
                  onChange={e => setCallingProvider(e.target.value as any)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-blue-500"
                >
                  <option value="browser">High-Definition Web Voice Engine (Built-in & Free)</option>
                  <option value="twilio">Twilio Voice API (Real Cellular Calls - $15 Free Credit)</option>
                  <option value="exotel">Exotel / Indian Telephony Gateway</option>
                </select>
                <span className="text-[10px] text-slate-400 mt-1 block">
                  {callingProvider === 'browser'
                    ? 'Plays real Telugu AI audio through speakers / mobile device with zero API charges'
                    : 'Calls the parent phone directly via cellular telephony line'}
                </span>
              </div>
            </div>

            {/* Twilio Credentials if Twilio selected */}
            {(whatsappProvider === 'twilio' || callingProvider === 'twilio') && (
              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
                <span className="font-bold text-slate-800 text-[11px] block">Twilio API Credentials:</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={twilioSid}
                    onChange={e => setTwilioSid(e.target.value)}
                    placeholder="Twilio Account SID (e.g. AC...)"
                    className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg font-mono text-xs text-slate-900"
                  />
                  <input
                    type="password"
                    value={twilioToken}
                    onChange={e => setTwilioToken(e.target.value)}
                    placeholder="Twilio Auth Token"
                    className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg font-mono text-xs text-slate-900"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Section 3: SMS DLT Gateway */}
          <div className="space-y-2">
            <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-blue-600" />
              3. Indian DLT Cellular SMS Sender ID
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">
                  SMS Sender Header / ID
                </label>
                <input
                  type="text"
                  defaultValue="CLGADM"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono text-xs text-slate-900 uppercase"
                />
                <span className="text-[10px] text-slate-400 mt-1 block">
                  e.g. CLGADM, VK-CLG, or Fast2SMS API header
                </span>
              </div>
              <div>
                <label className="font-semibold text-slate-700 block mb-1">
                  Default Target Student
                </label>
                <div className="px-3 py-2 bg-slate-100 border border-slate-200 rounded-xl text-slate-700 font-mono text-xs">
                  Raj Kumar (Roll: 24ECE101, +91 9390472505)
                </div>
              </div>
            </div>
          </div>

          {savedSuccess && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs flex items-center gap-2 font-medium">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Gateway and sender numbers updated successfully!</span>
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-slate-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 font-semibold cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold cursor-pointer shadow-xs"
            >
              Save Configuration
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
