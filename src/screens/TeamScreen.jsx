import { ArrowRight, MapPin } from 'lucide-react';
import { TEAM } from '../data/allenAustinData';
import LazyImage from '../components/LazyImage';
import ScreenHeader from '../components/ScreenHeader';

export default function TeamScreen({ onSelectPartner }) {
  return (
    <div className="screen-scroll fade-in">
      <ScreenHeader title="Team" />

      <div style={{ padding: '4px 20px 20px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <p style={{ fontSize: 13.5, color: '#5C6378', lineHeight: 1.5 }}>
          Operators first, advisors by experience. Meet our leadership in Houston.
        </p>

        {TEAM.map((partner) => (
          <div
            key={partner.id}
            onClick={() => onSelectPartner(partner)}
            className="card"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              padding: 14,
              cursor: 'pointer',
            }}
          >
            <LazyImage
              src={partner.image}
              alt={partner.name}
              style={{ width: 76, height: 76, borderRadius: 16, flexShrink: 0 }}
            />
            <div style={{ flex: 1, minWidth: 0 }}>
              <h2 className="font-serif" style={{ fontSize: 18, fontWeight: 700, color: '#1C2237', marginBottom: 3 }}>
                {partner.name}
              </h2>
              <p style={{ fontSize: 13, color: '#5C6378', marginBottom: 6 }}>{partner.role}</p>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 11.5, color: '#8A90A2' }}>
                <MapPin size={12} color="#FBB13C" />
                <span>{partner.location}</span>
              </div>
            </div>
            <span
              style={{
                width: 34,
                height: 34,
                borderRadius: 9999,
                backgroundColor: '#FBB13C',
                color: '#1C2237',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <ArrowRight size={16} />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
