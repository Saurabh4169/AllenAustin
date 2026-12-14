import { Calendar, CheckCircle2, MessageSquare } from 'lucide-react';
import LazyImage from '../components/LazyImage';
import ScreenHeader from '../components/ScreenHeader';

export default function ServiceDetailScreen({ service, onBack, onDiscuss, onBookConsultation }) {
  if (!service) return null;

  return (
    <div className="screen-scroll fade-in">
      <ScreenHeader title={service.title} onBack={onBack} />

      <div style={{ padding: '8px 20px 16px' }}>
        <div style={{ borderRadius: 18, overflow: 'hidden', height: 145, marginBottom: 12 }}>
          <LazyImage
            src={service.image}
            alt={service.title}
            style={{ width: '100%', height: '100%' }}
          />
        </div>

        <span
          style={{
            display: 'inline-block',
            fontSize: 10.5,
            fontWeight: 600,
            color: '#1C2237',
            backgroundColor: 'rgba(251, 177, 60, 0.28)',
            padding: '3px 9px',
            borderRadius: 9999,
            marginBottom: 6,
          }}
        >
          {service.badge}
        </span>

        <h2 className="font-serif" style={{ fontSize: 20, fontWeight: 700, color: '#1C2237', marginBottom: 6, lineHeight: 1.2 }}>
          {service.subtitle}
        </h2>

        <p style={{ fontSize: 13.5, color: '#5C6378', lineHeight: 1.5, marginBottom: 12 }}>
          {service.overview}
        </p>

        <div className="card" style={{ padding: 13, marginBottom: 14 }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: '#8A90A2', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>
            Key Highlights
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
            {service.highlights.map((item, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                <CheckCircle2 size={15} color="#FBB13C" style={{ flexShrink: 0, marginTop: 2 }} />
                <span style={{ fontSize: 12.5, color: '#1C2237', lineHeight: 1.35 }}>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <button
            onClick={() => onBookConsultation(service.title)}
            className="btn-gold"
            style={{ width: '100%', padding: '12px 20px', fontSize: 14 }}
          >
            <Calendar size={16} />
            <span>Book a Consultation</span>
          </button>
          <button
            onClick={() => onDiscuss(service.title)}
            className="btn-primary"
            style={{ width: '100%', padding: '12px 20px', fontSize: 14 }}
          >
            <MessageSquare size={16} />
            <span>Discuss this</span>
          </button>
        </div>
      </div>
    </div>
  );
}
