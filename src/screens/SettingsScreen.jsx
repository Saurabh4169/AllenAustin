import { useState } from 'react';
import { Bell, CheckCircle2, Lock, Shield } from 'lucide-react';
import ScreenHeader from '../components/ScreenHeader';

export default function SettingsScreen({ onBack }) {
  const [currentPw, setCurrentPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [pwSaved, setPwSaved] = useState(false);
  const [bookingNotifs, setBookingNotifs] = useState(true);
  const [insightsDigest, setInsightsDigest] = useState(true);
  const [twoFactor, setTwoFactor] = useState(false);

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (!currentPw.trim() || !newPw.trim()) return;
    setPwSaved(true);
    setCurrentPw('');
    setNewPw('');
    setTimeout(() => setPwSaved(false), 2500);
  };

  const inputStyle = {
    width: '100%',
    padding: '10px 12px',
    borderRadius: 10,
    border: '1px solid var(--border-subtle)',
    fontSize: 13.5,
    outline: 'none',
  };

  const toggleRow = (label, Icon, value, onChange) => (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '12px 0',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <Icon size={17} color="#1C2237" />
        <span style={{ fontSize: 14, color: '#1C2237', fontWeight: 500 }}>{label}</span>
      </div>
      <button
        type="button"
        onClick={() => onChange(!value)}
        style={{
          width: 44,
          height: 24,
          borderRadius: 9999,
          border: 'none',
          backgroundColor: value ? '#1C2237' : '#D1D5DB',
          position: 'relative',
          cursor: 'pointer',
          transition: 'background-color 0.2s ease',
        }}
      >
        <span
          style={{
            position: 'absolute',
            top: 3,
            left: value ? 23 : 3,
            width: 18,
            height: 18,
            borderRadius: 9999,
            backgroundColor: value ? '#FBB13C' : '#FFFFFF',
            transition: 'left 0.2s ease',
          }}
        />
      </button>
    </div>
  );

  return (
    <div className="screen-scroll fade-in">
      <ScreenHeader title="Settings" onBack={onBack} />

      <div style={{ padding: '14px 20px 28px', display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* Change Password */}
        <form onSubmit={handlePasswordSubmit} className="card" style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 2 }}>
            <Lock size={16} color="#1C2237" />
            <p style={{ fontSize: 14, fontWeight: 700, color: '#1C2237' }}>Change Password</p>
          </div>
          <input
            type="password"
            value={currentPw}
            onChange={(e) => setCurrentPw(e.target.value)}
            placeholder="Current password"
            style={inputStyle}
          />
          <input
            type="password"
            value={newPw}
            onChange={(e) => setNewPw(e.target.value)}
            placeholder="New password"
            style={inputStyle}
          />
          {pwSaved && (
            <p style={{ fontSize: 12.5, color: '#15803D', display: 'flex', alignItems: 'center', gap: 5 }}>
              <CheckCircle2 size={14} /> Password updated
            </p>
          )}
          <button type="submit" className="btn-primary" style={{ width: '100%', padding: '11px 16px', fontSize: 13.5 }}>
            Update Password
          </button>
        </form>

        {/* Notifications & Security */}
        <div className="card" style={{ padding: '6px 16px' }}>
          {toggleRow('Booking Updates', Bell, bookingNotifs, setBookingNotifs)}
          <div style={{ height: 1, backgroundColor: 'var(--border-subtle)' }} />
          {toggleRow('TPL Insights Digest', Bell, insightsDigest, setInsightsDigest)}
          <div style={{ height: 1, backgroundColor: 'var(--border-subtle)' }} />
          {toggleRow('Two-Factor Auth', Shield, twoFactor, setTwoFactor)}
        </div>
      </div>
    </div>
  );
}
