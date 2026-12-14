import { ShieldCheck, Star } from 'lucide-react';
import ScreenHeader from '../components/ScreenHeader';

export function PrivacyScreen({ onBack }) {
  return (
    <div className="screen-scroll fade-in">
      <ScreenHeader title="Privacy Policy" onBack={onBack} />
      <div style={{ padding: '14px 20px 28px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div className="card" style={{ padding: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <ShieldCheck size={18} color="#FBB13C" />
            <h2 style={{ fontSize: 15, fontWeight: 700, color: '#1C2237' }}>Confidentiality &amp; Data Protection</h2>
          </div>
          <p style={{ fontSize: 13.5, color: '#5C6378', lineHeight: 1.6, marginBottom: 10 }}>
            Allen Austin respects the confidentiality of every board, CEO, founder, and executive candidate. Consultation requests and enquiries are used solely to coordinate advisory discussions with our Houston team.
          </p>
          <p style={{ fontSize: 13.5, color: '#5C6378', lineHeight: 1.6 }}>
            Bookings made in this mobile app are stored locally on your device. We do not sell or share personal information with third parties.
          </p>
        </div>
      </div>
    </div>
  );
}

export function ClientReviewsScreen({ onBack }) {
  const highlights = [
    {
      title: '92% Two-Year Retention',
      text: 'Allen Austin’s Foresight™ process delivers a 92% placement retention rate at the two-year mark compared to an industry average of 55%.',
    },
    {
      title: 'Operators First, Advisors by Experience',
      text: 'Senior partners bring direct P&L and operating leadership experience to every board and C-suite engagement.',
    },
  ];

  return (
    <div className="screen-scroll fade-in">
      <ScreenHeader title="Client Track Record" onBack={onBack} />
      <div style={{ padding: '14px 20px 28px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {highlights.map((h) => (
          <div key={h.title} className="card" style={{ padding: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
              <Star size={15} color="#FBB13C" fill="#FBB13C" />
              <h2 style={{ fontSize: 15, fontWeight: 700, color: '#1C2237' }}>{h.title}</h2>
            </div>
            <p style={{ fontSize: 13.5, color: '#5C6378', lineHeight: 1.55 }}>{h.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
