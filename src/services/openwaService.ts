// Local WhatsApp Service (OpenWA Gateway)
// API Key: owa_k1_60f66267b2dd72001626163791c844efae04fe844866ce8f62503c4c8e630251
// Connected to local OpenWA gateway running on port 2785

export const OPENWA_CONFIG = {
  baseUrl: '/openwa', // Proxied via Vite to http://localhost:2785
  directUrl: 'http://localhost:2785',
  apiKey: 'owa_k1_60f66267b2dd72001626163791c844efae04fe844866ce8f62503c4c8e630251',
  sessionName: 'attendance-gateway',
};

export interface OpenWASession {
  id: string;
  name: string;
  status: 'created' | 'initializing' | 'qr_ready' | 'authenticating' | 'ready' | 'failed' | 'stopped';
  phone?: string;
  pushName?: string;
  connectedAt?: string;
  lastActive?: string;
  lastError?: string;
  engineLoaded?: boolean;
}

export interface SendWhatsAppResult {
  success: boolean;
  messageId?: string;
  status: string;
  error?: string;
  chatId?: string;
}

const getHeaders = (apiKey: string = OPENWA_CONFIG.apiKey) => ({
  'X-API-Key': apiKey,
  'Content-Type': 'application/json',
});

// Format phone number to WhatsApp JID (e.g. 919390472505@c.us)
export const formatWhatsAppChatId = (phone: string): string => {
  const digits = phone.replace(/\D/g, '');
  if (digits.startsWith('91') && digits.length === 12) {
    return `${digits}@c.us`;
  }
  if (digits.length === 10) {
    return `91${digits}@c.us`;
  }
  return `${digits}@c.us`;
};

// Check OpenWA Health
export const checkOpenWAHealth = async (): Promise<{ online: boolean; message: string }> => {
  try {
    const res = await fetch(`${OPENWA_CONFIG.baseUrl}/api/health`, {
      method: 'GET',
      headers: getHeaders(),
    });
    if (res.ok) {
      const data = await res.json();
      return { online: true, message: `OpenWA Gateway Online (Status: ${data.status || 'ok'})` };
    }
    return { online: false, message: `OpenWA returned HTTP ${res.status}` };
  } catch (err: any) {
    // If proxy failed, try direct fetch
    try {
      const direct = await fetch(`${OPENWA_CONFIG.directUrl}/api/health`, {
        method: 'GET',
        headers: getHeaders(),
      });
      if (direct.ok) {
        return { online: true, message: 'OpenWA Online via Direct Port 2785' };
      }
    } catch (_) {}
    return { online: false, message: 'OpenWA not running on port 2785' };
  }
};

// List all sessions
export const getOpenWASessions = async (): Promise<OpenWASession[]> => {
  try {
    const res = await fetch(`${OPENWA_CONFIG.baseUrl}/api/sessions`, {
      headers: getHeaders(),
    });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch (e) {
    return [];
  }
};

// Get or find the active session ID
export const getActiveSessionId = async (): Promise<string | null> => {
  const sessions = await getOpenWASessions();
  if (sessions.length === 0) return null;
  // Prefer ready or qr_ready session
  const readySession = sessions.find(s => s.status === 'ready');
  if (readySession) return readySession.id;
  const qrSession = sessions.find(s => s.status === 'qr_ready' || s.status === 'initializing');
  if (qrSession) return qrSession.id;
  return sessions[0].id;
};

// Send direct WhatsApp text message via OpenWA
export const sendWhatsAppMessage = async (
  phone: string,
  message: string,
  customSessionId?: string
): Promise<SendWhatsAppResult> => {
  try {
    const sessionId = customSessionId || (await getActiveSessionId());
    if (!sessionId) {
      return {
        success: false,
        status: 'no_session',
        error: 'No active WhatsApp session found. Please initialize session in OpenWA dashboard.',
      };
    }

    const chatId = formatWhatsAppChatId(phone);

    const res = await fetch(`${OPENWA_CONFIG.baseUrl}/api/sessions/${sessionId}/messages/send-text`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({
        chatId,
        text: message,
      }),
    });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      return {
        success: false,
        status: 'http_error',
        error: errData.message || `Failed to send WhatsApp message (HTTP ${res.status})`,
        chatId,
      };
    }

    const data = await res.json();
    return {
      success: true,
      status: 'delivered',
      messageId: data.id || data.messageId,
      chatId,
    };
  } catch (err: any) {
    return {
      success: false,
      status: 'network_error',
      error: err.message || 'Network error sending WhatsApp message',
    };
  }
};

// Send direct Telugu Audio Voice Note (PTT) via OpenWA
export const sendWhatsAppVoiceNote = async (
  phone: string,
  teluguText: string,
  customSessionId?: string
): Promise<SendWhatsAppResult> => {
  try {
    const sessionId = customSessionId || (await getActiveSessionId());
    if (!sessionId) {
      return {
        success: false,
        status: 'no_session',
        error: 'No active WhatsApp session found',
      };
    }

    const chatId = formatWhatsAppChatId(phone);

    // Fetch synthesized Telugu audio from Google TTS
    const ttsUrl = `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(teluguText)}&tl=te&client=tw-ob`;
    const audioRes = await fetch(ttsUrl);
    if (!audioRes.ok) {
      return { success: false, status: 'tts_error', error: 'TTS synthesis error', chatId };
    }
    const blob = await audioRes.blob();
    const reader = new FileReader();
    const dataUri = await new Promise<string>((resolve, reject) => {
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });

    const res = await fetch(`${OPENWA_CONFIG.baseUrl}/api/sessions/${sessionId}/messages/send-audio`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({
        chatId,
        base64: dataUri,
        mimetype: 'audio/mp3',
        ptt: true,
      }),
    });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      return {
        success: false,
        status: 'http_error',
        error: errData.message || `Failed to send audio (HTTP ${res.status})`,
        chatId,
      };
    }

    const data = await res.json();
    return {
      success: true,
      status: 'delivered',
      messageId: data.id || data.messageId,
      chatId,
    };
  } catch (err: any) {
    return {
      success: false,
      status: 'network_error',
      error: err.message || 'Network error sending WhatsApp voice note',
    };
  }
};

// Request QR Code for session
export const getSessionQrCode = async (sessionId: string): Promise<string | null> => {
  try {
    const res = await fetch(`${OPENWA_CONFIG.baseUrl}/api/sessions/${sessionId}/qr`, {
      headers: getHeaders(),
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data.qrCode || null;
  } catch (e) {
    return null;
  }
};

// Request Pairing Code
export const requestPairingCode = async (sessionId: string, phoneNumber: string): Promise<string | null> => {
  try {
    const cleanPhone = phoneNumber.replace(/\D/g, '');
    const res = await fetch(`${OPENWA_CONFIG.baseUrl}/api/sessions/${sessionId}/pairing-code`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ phoneNumber: cleanPhone }),
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data.code || null;
  } catch (e) {
    return null;
  }
};
