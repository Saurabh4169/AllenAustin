import { CheckCircle2, ExternalLink, MapPin, MessageSquare } from 'lucide-react';
import LazyImage from '../components/LazyImage';
import ScreenHeader from '../components/ScreenHeader';

export default function PartnerProfileScreen({ partner, onBack, onContact }) {
  if (!partner) return null;

  return (
    <div className="screen-scroll fade-in">
      <ScreenHeader title="Partner Profile" onBack={onBack} />

      <div style={{ padding: '4px 20px 28px' }}>
        <div className="card" style={{ padding: 18, marginBottom: 16, textAlign: 'center' }}>
          <div style={{ width: 104, height: 104, borderRadius: 9999, overflow: 'hidden', margin: '0 auto 14px' }}>
            <LazyImage src={partner.image} alt={partner.name} style={{ width: '100%', height: '100%' }} />
          </div>
          <h2 className="font-serif" style={{ fontSize: 22, fontWeight: 700, color: '#1C2237', marginBottom: 4 }}>
            {partner.name}
          </h2>
          <p style={{ fontSize: 13.5, color: '#5C6378', marginBottom: 8 }}>{partner.role}</p>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 12, color: '#8A90A2' }}>
            <MapPin size={13} color="#FBB13C" />
            <span>{partner.location}</span>
          </div>
        </div>

        <p style={{ fontSize: 14, color: '#3F4659', lineHeight: 1.6, marginBottom: 18 }}>
          {partner.bio}
        </p>

        <div className="card" style={{ padding: 16, marginBottom: 20 }}>
          <p style={{ fontSize: 11.5, fontWeight: 700, color: '#8A90A2', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 10 }}>
            Practice &amp; Credentials
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
            {partner.highlights.map((item, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: 9 }}>
                <CheckCircle2 size={16} color="#FBB13C" style={{ flexShrink: 0, marginTop: 2 }} />
                <span style={{ fontSize: 13.5, color: '#1C2237', lineHeight: 1.4 }}>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <button onClick={() => onContact(partner.name)} className="btn-primary" style={{ width: '100%' }}>
            <MessageSquare size={17} />
            <span>Connect with {partner.name}</span>
          </button>
          <a
            href="https://www.linkedin.com/company/allen-austin"
            target="_blank"
            rel="noreferrer"
            style={{
              width: '100%',
              padding: '13px 20px',
              borderRadius: 9999,
              border: '1px solid var(--border-subtle)',
              backgroundColor: '#FFFFFF',
              color: '#1C2237',
              fontSize: 14,
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              textDecoration: 'none',
            }}
          >
            <ExternalLink size={16} />
            <span>LinkedIn Profile</span>
          </a>
        </div>
      </div>
    </div>
  );
}
