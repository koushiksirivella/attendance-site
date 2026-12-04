// Frontend API Client connecting to Express Backend on Port 3001

const API_BASE = '/api';

export const api = {
  // Check backend health
  async getHealth() {
    try {
      const res = await fetch(`${API_BASE}/health`);
      return await res.json();
    } catch (e) {
      return { status: 'offline', error: e };
    }
  },

  // Mark attendance (triggers SMS, WhatsApp, and background call)
  async markAttendance(payload: {
    student: any;
    periodId: string;
    periodName: string;
    periodTiming: string;
    className: string;
    status: 'present' | 'absent' | 'late';
    subjectName?: string;
  }) {
    const res = await fetch(`${API_BASE}/attendance/mark`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return await res.json();
  },

  // Mark all students absent in batch
  async markAllAbsent(payload: {
    students: any[];
    periodId: string;
    periodName: string;
    periodTiming: string;
    className: string;
  }) {
    const res = await fetch(`${API_BASE}/attendance/mark-all-absent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return await res.json();
  },

  // Get active background calls
  async getActiveCalls() {
    try {
      const res = await fetch(`${API_BASE}/calls/active`);
      return await res.json();
    } catch (e) {
      return { activeCalls: [] };
    }
  },

  // Get stored conversations
  async getConversations() {
    try {
      const res = await fetch(`${API_BASE}/conversations`);
      return await res.json();
    } catch (e) {
      return { conversations: [] };
    }
  },

  // Get SMS & WhatsApp alerts
  async getAlerts() {
    try {
      const res = await fetch(`${API_BASE}/alerts`);
      return await res.json();
    } catch (e) {
      return { alerts: [] };
    }
  },

  // Get college analytics and defaulters (<75%)
  async getAnalytics() {
    try {
      const res = await fetch(`${API_BASE}/analytics`);
      return await res.json();
    } catch (e) {
      return null;
    }
  },

  // Simulate parent calling the college AI phone number directly
  async simulateParentIncomingCall(payload: {
    callerPhone?: string;
    studentName?: string;
    rollNumber?: string;
  }) {
    const res = await fetch(`${API_BASE}/calls/parent-incoming`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return await res.json();
  },
};
