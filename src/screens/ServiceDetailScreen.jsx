import { ArrowLeft, Calendar, CheckCircle2, Clock, MapPin, ShieldCheck } from 'lucide-react';
import LazyImage from '../components/LazyImage';
import { BOOKING_CONFIG } from '../config/bookingConfig';

export default function ServiceDetailScreen({ service, onBack, onBookConsultation }) {
  if (!service) return null;

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
      <div className="screen-scroll fade-in" style={{ paddingBottom: 160 }}>
      {/* Tall Hero Image */}
      <div style={{ position: 'relative', height: 270, overflow: 'hidden' }}>
        <LazyImage
          src={service.image}
          alt={service.title}
          style={{ width: '100%', height: '100%' }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(28,34,55,0.4) 0%, rgba(28,34,55,0.1) 60%, rgba(28,34,55,0.45) 100%)',
          }}
        />
        <button
          onClick={onBack}
          aria-label="Go back"
          style={{
            position: 'absolute',
            top: 16,
            left: 16,
            width: 38,
            height: 38,
            borderRadius: 9999,
            border: '1px solid rgba(255,255,255,0.25)',
            backgroundColor: 'rgba(28, 34, 55, 0.65)',
            backdropFilter: 'blur(8px)',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <ArrowLeft size={18} strokeWidth={2} />
        </button>
      </div>

      {/* Curved White Content Sheet */}
      <div
        style={{
          backgroundColor: '#FFFFFF',
          borderTopLeftRadius: 28,
          borderTopRightRadius: 28,
          marginTop: -28,
          padding: '22px 20px 16px',
          position: 'relative',
          zIndex: 5,
          minHeight: 'calc(100% - 242px)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div>
        <h1 className="font-serif" style={{ fontSize: 24, fontWeight: 700, color: '#1C2237', marginBottom: 4 }}>
          {service.title}
        </h1>
        <p style={{ fontSize: 12.5, color: '#5C6378', display: 'flex', alignItems: 'center', gap: 5, marginBottom: 14 }}>
          <MapPin size={13} color="#FBB13C" />
          <span>Houston, TX · {service.badge}</span>
        </p>

        {/* 3 Feature Chips */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginBottom: 16 }}>
          <div className="card" style={{ padding: '9px 8px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5 }}>
            <Clock size={13} color="#1C2237" />
            <span style={{ fontSize: 11.5, fontWeight: 600, color: '#1C2237' }}>Tailored</span>
          </div>
          <div className="card" style={{ padding: '9px 8px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5 }}>
            <ShieldCheck size={13} color="#1C2237" />
            <span style={{ fontSize: 11.5, fontWeight: 600, color: '#1C2237' }}>Senior-Led</span>
          </div>
          <div className="card" style={{ padding: '9px 8px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5 }}>
            <Calendar size={13} color="#1C2237" />
            <span style={{ fontSize: 11.5, fontWeight: 600, color: '#1C2237' }}>Private</span>
          </div>
        </div>

        <p style={{ fontSize: 13.5, color: '#5C6378', lineHeight: 1.55, marginBottom: 16 }}>
          {service.overview}
        </p>

        <div className="card" style={{ padding: 14, marginBottom: 18 }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: '#8A90A2', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>
            Key Highlights
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {service.highlights.map((item, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                <CheckCircle2 size={15} color="#FBB13C" style={{ flexShrink: 0, marginTop: 2 }} />
                <span style={{ fontSize: 13, color: '#1C2237', lineHeight: 1.4 }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
        </div>

        </div>
      </div>

      {/* Fixed Action Bar just above the lower toggle bar */}
      <div
        style={{
          position: 'absolute',
          bottom: 84,
          left: 16,
          right: 16,
          zIndex: 40,
          backgroundColor: '#1C2237',
          borderRadius: 9999,
          padding: '8px 8px 8px 18px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          boxShadow: '0 8px 20px rgba(28, 34, 55, 0.2)',
        }}
      >
        <div>
          <span style={{ fontSize: 18, fontWeight: 700, color: '#FFFFFF' }}>{BOOKING_CONFIG.SAMPLE_FEE}</span>
          <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.72)' }}> · Sample fee</span>
        </div>
        <button
          onClick={() => onBookConsultation(service.title)}
          style={{
            backgroundColor: '#FBB13C',
            color: '#1C2237',
            border: 'none',
            borderRadius: 9999,
            padding: '11px 18px',
            fontSize: 12.5,
            fontWeight: 700,
            letterSpacing: '0.03em',
            cursor: 'pointer',
          }}
        >
          BOOK CONSULTATION
        </button>
      </div>
    </div>
  );
}
