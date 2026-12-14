import { APPROACH_PILLARS } from '../data/allenAustinData';
import ScreenHeader from '../components/ScreenHeader';

export default function ApproachScreen({ onBack, onContact }) {
  return (
    <div className="screen-scroll fade-in">
      <ScreenHeader title="Our Approach" onBack={onBack} />

      <div style={{ padding: '4px 20px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div
          style={{
            backgroundColor: '#1C2237',
            color: '#FFFFFF',
            borderRadius: 20,
            padding: 20,
          }}
        >
          <p style={{ fontSize: 11, fontWeight: 600, color: '#FBB13C', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8 }}>
            Methodology
          </p>
          <h2 className="font-serif" style={{ fontSize: 21, lineHeight: 1.25, marginBottom: 8 }}>
            Solving the root causes of executive failure
          </h2>
          <p style={{ fontSize: 13.5, color: 'rgba(255,255,255,0.78)', lineHeight: 1.55 }}>
            Most executive missteps stem from cultural, behavioral, and contextual mismatches—not a lack of resume qualifications.
          </p>
        </div>

        {APPROACH_PILLARS.map((pillar, idx) => (
          <div key={idx} className="card" style={{ padding: 18 }}>
            <h3 className="font-serif" style={{ fontSize: 17, fontWeight: 700, color: '#1C2237', marginBottom: 6 }}>
              {pillar.title}
            </h3>
            <p style={{ fontSize: 13.5, color: '#5C6378', lineHeight: 1.55 }}>
              {pillar.description}
            </p>
          </div>
        ))}

        <button onClick={() => onContact('Our Approach')} className="btn-gold" style={{ width: '100%', marginTop: 4 }}>
          Start a conversation
        </button>
      </div>
    </div>
  );
}
