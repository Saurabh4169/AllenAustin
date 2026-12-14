import { useState } from 'react';
import { CheckCircle2, Play, Send, Users } from 'lucide-react';
import { IMAGES } from '../data/allenAustinData';
import LazyImage from '../components/LazyImage';
import ScreenHeader from '../components/ScreenHeader';

const SPEAKERS = [
  { name: 'Rob Andrews', topic: 'Total Performance Leadership™ in Practice', role: 'Chairman & CEO, Allen Austin' },
  { name: 'Board & CEO Roundtable', topic: 'Navigating AI & Executive Governance', role: 'Houston Executive Series' },
];

const VIDEOS = [
  { id: 'v1', title: 'Building Cultures That Retain Top Talent', duration: '4:15', image: IMAGES.culturePerformance },
  { id: 'v2', title: 'The Foresight™ Approach to CEO Succession', duration: '3:40', image: IMAGES.boardAdvisory },
];

export default function LeadershipBreakfastScreen({ onBack }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [requested, setRequested] = useState(false);

  const handleRequest = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setRequested(true);
  };

  return (
    <div className="screen-scroll fade-in">
      <ScreenHeader title="Leadership Breakfast" onBack={onBack} />

      <div style={{ padding: '12px 20px 28px', display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ backgroundColor: '#1C2237', color: '#FFFFFF', borderRadius: 14, padding: 18 }}>
          <p style={{ fontSize: 11, fontWeight: 600, color: '#FBB13C', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 6 }}>
            Houston Peer-to-Peer Forum
          </p>
          <h2 className="font-serif" style={{ fontSize: 20, lineHeight: 1.25, marginBottom: 6 }}>
            The Leadership Breakfast Series
          </h2>
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.78)', lineHeight: 1.5 }}>
            Invitation-only discussions for founders, CEOs, and board directors.
          </p>
        </div>

        {/* Past Speakers */}
        <div>
          <p style={{ fontSize: 12, fontWeight: 700, color: '#8A90A2', textTransform: 'uppercase', marginBottom: 10 }}>
            Past Speakers
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {SPEAKERS.map((s) => (
              <div key={s.name} className="card" style={{ padding: 14, display: 'flex', gap: 12, alignItems: 'center' }}>
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 9999,
                    backgroundColor: 'rgba(251, 177, 60, 0.22)',
                    color: '#1C2237',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Users size={18} />
                </div>
                <div>
                  <p style={{ fontSize: 14, fontWeight: 700, color: '#1C2237', marginBottom: 2 }}>{s.topic}</p>
                  <p style={{ fontSize: 12, color: '#5C6378' }}>{s.name} · {s.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Session Videos */}
        <div>
          <p style={{ fontSize: 12, fontWeight: 700, color: '#8A90A2', textTransform: 'uppercase', marginBottom: 10 }}>
            Session Highlights
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {VIDEOS.map((v) => (
              <div key={v.id} className="card" style={{ padding: 8 }}>
                <div style={{ position: 'relative', height: 84, borderRadius: 6, overflow: 'hidden', marginBottom: 8 }}>
                  <LazyImage src={v.image} alt={v.title} style={{ width: '100%', height: '100%' }} />
                  <span
                    style={{
                      position: 'absolute',
                      inset: 0,
                      margin: 'auto',
                      width: 30,
                      height: 30,
                      borderRadius: 9999,
                      backgroundColor: 'rgba(28,34,55,0.8)',
                      color: '#FBB13C',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Play size={13} fill="#FBB13C" />
                  </span>
                </div>
                <p style={{ fontSize: 12, fontWeight: 600, color: '#1C2237', lineHeight: 1.3, marginBottom: 3 }}>
                  {v.title}
                </p>
                <p style={{ fontSize: 11, color: '#8A90A2' }}>{v.duration}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Invitation Form */}
        {requested ? (
          <div className="card" style={{ padding: 18, textAlign: 'center' }}>
            <CheckCircle2 size={28} color="#FBB13C" style={{ margin: '0 auto 8px' }} />
            <p style={{ fontSize: 15, fontWeight: 700, color: '#1C2237', marginBottom: 4 }}>Invitation Requested</p>
            <p style={{ fontSize: 12.5, color: '#5C6378' }}>
              We will send upcoming Houston Leadership Breakfast dates to {email}.
            </p>
          </div>
        ) : (
          <form onSubmit={handleRequest} className="card" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <p style={{ fontSize: 14, fontWeight: 700, color: '#1C2237' }}>Request an Invitation</p>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full Name *"
              style={{ width: '100%', padding: '10px 12px', borderRadius: 10, border: '1px solid var(--border-subtle)', fontSize: 13.5, outline: 'none' }}
            />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Work Email *"
              style={{ width: '100%', padding: '10px 12px', borderRadius: 10, border: '1px solid var(--border-subtle)', fontSize: 13.5, outline: 'none' }}
            />
            <input
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Company / Board"
              style={{ width: '100%', padding: '10px 12px', borderRadius: 10, border: '1px solid var(--border-subtle)', fontSize: 13.5, outline: 'none' }}
            />
            <button type="submit" className="btn-gold" style={{ width: '100%', padding: '11px 16px', fontSize: 13.5 }}>
              <Send size={15} />
              <span>Request Invitation</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
