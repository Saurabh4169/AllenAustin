import { Building2 } from 'lucide-react';
import ScreenHeader from '../components/ScreenHeader';

const INDUSTRIES = [
  {
    name: 'Consumer Packaged Goods & Durables',
    description: 'Executive search and leadership advisory for retail, food, beverage, and consumer brands.',
  },
  {
    name: 'Private Equity',
    description: 'Portfolio company leadership assessment, CEO placement, and board advisory.',
  },
  {
    name: 'Industrial & Manufacturing',
    description: 'Operational leaders with P&L experience across industrial and manufacturing enterprises.',
  },
  {
    name: 'Energy & Infrastructure',
    description: 'Houston-headquartered expertise serving energy, power, and infrastructure organizations.',
  },
  {
    name: 'Technology & AI Governance',
    description: 'Technology executives and board advisors guiding digital and AI transformation.',
  },
  {
    name: 'Financial & Professional Services',
    description: 'C-suite and board leadership for financial institutions and advisory firms.',
  },
];

export default function IndustriesScreen({ onBack, onContact }) {
  return (
    <div className="screen-scroll fade-in">
      <ScreenHeader title="Industries" onBack={onBack} />

      <div style={{ padding: '12px 20px 28px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <p style={{ fontSize: 13.5, color: '#5C6378', lineHeight: 1.5, marginBottom: 4 }}>
          Specialized executive search and leadership advisory across core global sectors.
        </p>

        {INDUSTRIES.map((ind) => (
          <div key={ind.name} className="card" style={{ padding: 15, display: 'flex', gap: 12, alignItems: 'flex-start' }}>
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                backgroundColor: 'rgba(251, 177, 60, 0.2)',
                color: '#1C2237',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Building2 size={18} />
            </div>
            <div>
              <h2 style={{ fontSize: 14.5, fontWeight: 700, color: '#1C2237', marginBottom: 3 }}>
                {ind.name}
              </h2>
              <p style={{ fontSize: 12.5, color: '#5C6378', lineHeight: 1.45 }}>
                {ind.description}
              </p>
            </div>
          </div>
        ))}

        <button onClick={() => onContact('Industries')} className="btn-primary" style={{ width: '100%', marginTop: 6 }}>
          Discuss Your Sector
        </button>
      </div>
    </div>
  );
}
