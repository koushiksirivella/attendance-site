import React from 'react';
import { useAttendance } from '../../context/AttendanceContext';

interface NavbarProps {
  currentTab: 'attendance' | 'conversations' | 'whatsapp' | 'analytics';
  setCurrentTab: (tab: 'attendance' | 'conversations' | 'whatsapp' | 'analytics') => void;
  onOpenGatewaySettings: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentTab, setCurrentTab, onOpenGatewaySettings }) => {
  const { activeBackgroundCalls, isBackendConnected, masterPhone } = useAttendance();

  const activeCount = activeBackgroundCalls.length;

  return (
    <div className="verix-navbar-container">
      {/* Verix App Header */}
      <header className="app-header">
        <div className="brand-area">
          <div className="brand-logo">VA</div>
          <div>
            <h1 className="brand-title">Verix Attendance System</h1>
            <p className="brand-subtitle">MIC College of Technology • Autonomous Attendance & AI Telephony</p>
          </div>
        </div>

        <div className="user-area">
          {/* Active Calls in Background Indicator */}
          {activeCount > 0 && (
            <div
              onClick={() => setCurrentTab('conversations')}
              className="unsaved-badge"
              style={{
                cursor: 'pointer',
                background: '#eff6ff',
                borderColor: '#bfdbfe',
                color: '#1d4ed8',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '8px 12px',
                borderRadius: 8,
                fontSize: 11,
                fontWeight: 700,
              }}
            >
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#2563eb', display: 'inline-block' }} />
              <span>{activeCount} AI Parent Call{activeCount > 1 ? 's' : ''} Active</span>
            </div>
          )}

          {/* User Card (Verix Style) */}
          <div className="user-card">
            <div className="user-avatar">VA</div>
            <div className="user-info">
              <p className="user-name">Faculty In-Charge</p>
              <p className="user-role">MIC COLLEGE OF TECHNOLOGY</p>
            </div>
          </div>

          {/* Gateway & Sender Number Button */}
          <button
            onClick={onOpenGatewaySettings}
            className="logout-button"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
            title="Configure Sender Phone Number & Telephony Gateway"
          >
            <span>⚙</span>
            <span>Gateway & Numbers</span>
          </button>
        </div>
      </header>

      {/* Verix School Strip */}
      <section className="school-strip">
        <div className="school-item">
          <p className="school-label">Institution</p>
          <p className="school-value">MIC College of Technology</p>
        </div>
        <div className="school-item">
          <p className="school-label">Academic Year</p>
          <p className="school-value">2026-27 • Semester 4</p>
        </div>
        <div className="school-item">
          <p className="school-label">Sender / Caller ID Number</p>
          <p className="school-value" style={{ color: '#2563eb', fontWeight: 800 }}>
            +91 {masterPhone || '9390472505'}
          </p>
        </div>
        <div className="school-item">
          <p className="school-label">Backend Telephony Status</p>
          <p className="school-value" style={{ color: isBackendConnected ? '#15803d' : '#b45309' }}>
            ● {isBackendConnected ? 'Online (Telugu AI Voice Ready)' : 'Connecting...'}
          </p>
        </div>
      </section>

      {/* Verix Navigation Bar */}
      <nav className="nav-wrapper">
        <div className="nav-list">
          <button
            onClick={() => setCurrentTab('attendance')}
            className={`nav-button ${currentTab === 'attendance' ? 'active' : ''}`}
          >
            <span className="nav-icon">✓</span>
            <span>Daily Attendance</span>
          </button>

          <button
            onClick={() => setCurrentTab('conversations')}
            className={`nav-button ${currentTab === 'conversations' ? 'active' : ''}`}
          >
            <span className="nav-icon">📞</span>
            <span>Call Conversations</span>
            {activeCount > 0 && (
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#ef4444', display: 'inline-block' }} />
            )}
          </button>

          <button
            onClick={() => setCurrentTab('whatsapp')}
            className={`nav-button ${currentTab === 'whatsapp' ? 'active' : ''}`}
          >
            <span className="nav-icon">NT</span>
            <span>WhatsApp & SMS Gateway</span>
          </button>

          <button
            onClick={() => setCurrentTab('analytics')}
            className={`nav-button ${currentTab === 'analytics' ? 'active' : ''}`}
          >
            <span className="nav-icon">RP</span>
            <span>Defaulters (&lt;75% Risk)</span>
          </button>
        </div>
      </nav>
    </div>
  );
};
