import { useState } from 'react';
import { ArrowRight, LayoutGrid, List, MapPin } from 'lucide-react';
import { TEAM } from '../data/allenAustinData';
import LazyImage from '../components/LazyImage';
import ScreenHeader from '../components/ScreenHeader';

const CATEGORIES = ['All', 'Leadership', 'Partners', 'Senior Advisors', 'Practice Team'];

function getTeamCategory(partner) {
  const role = partner.role.toLowerCase();
  if (role.includes('chairman') || role.includes('senior partner')) return 'Leadership';
  if (role === 'partner') return 'Partners';
  if (role.includes('senior advisor')) return 'Senior Advisors';
  return 'Practice Team';
}

export default function TeamScreen({ onSelectPartner }) {
  const [category, setCategory] = useState('All');
  const [viewMode, setViewMode] = useState('list'); // 'list' | 'grid'

  const filtered = TEAM.filter((p) => category === 'All' || getTeamCategory(p) === category);

  return (
    <div className="screen-scroll fade-in">
      <ScreenHeader
        title="Team"
        subtitle="Operators first, advisors by experience"
        rightAction={
          <div
            style={{
              display: 'inline-flex',
              backgroundColor: '#F4F4F6',
              borderRadius: 9999,
              padding: 3,
              flexShrink: 0,
            }}
          >
            {[
              { id: 'list', Icon: List, label: 'List view' },
              { id: 'grid', Icon: LayoutGrid, label: 'Grid view' },
            ].map(({ id, Icon, label }) => {
              const active = viewMode === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setViewMode(id)}
                  aria-label={label}
                  style={{
                    width: 32,
                    height: 30,
                    borderRadius: 9999,
                    border: 'none',
                    backgroundColor: active ? '#1C2237' : 'transparent',
                    color: active ? '#FFFFFF' : '#5C6378',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                  }}
                >
                  <Icon size={15} />
                </button>
              );
            })}
          </div>
        }
      />

      {/* Category Pills */}
      <div
        className="no-scrollbar"
        style={{
          display: 'flex',
          flexWrap: 'nowrap',
          overflowX: 'auto',
          gap: 8,
          padding: '12px 20px 14px',
        }}
      >
        {CATEGORIES.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              style={{
                padding: '7px 14px',
                borderRadius: 9999,
                border: active ? 'none' : '1px solid var(--border-subtle)',
                backgroundColor: active ? '#1C2237' : '#FFFFFF',
                color: active ? '#FFFFFF' : '#5C6378',
                fontSize: 12.5,
                fontWeight: 600,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
              }}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Team List or Grid */}
      {viewMode === 'list' ? (
        <div style={{ padding: '0 20px 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          {filtered.map((partner) => (
            <div
              key={partner.id}
              onClick={() => onSelectPartner(partner)}
              className="card"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                padding: 12,
                cursor: 'pointer',
              }}
            >
              <LazyImage
                src={partner.image}
                alt={partner.name}
                style={{ width: 68, height: 68, borderRadius: 8, flexShrink: 0 }}
              />
              <div style={{ flex: 1, minWidth: 0 }}>
                <h2 className="font-serif" style={{ fontSize: 16.5, fontWeight: 700, color: '#1C2237', marginBottom: 2 }}>
                  {partner.name}
                </h2>
                <p style={{ fontSize: 12.5, color: '#5C6378', marginBottom: 4 }}>{partner.role}</p>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 11, color: '#8A90A2' }}>
                  <MapPin size={11} color="#FBB13C" />
                  <span>{partner.location}</span>
                </div>
              </div>
              <span
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 9999,
                  backgroundColor: '#FBB13C',
                  color: '#1C2237',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <ArrowRight size={15} />
              </span>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ padding: '0 20px 24px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          {filtered.map((partner) => (
            <div
              key={partner.id}
              onClick={() => onSelectPartner(partner)}
              className="card"
              style={{
                padding: 10,
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ height: 110, borderRadius: 6, overflow: 'hidden', marginBottom: 8 }}>
                  <LazyImage src={partner.image} alt={partner.name} style={{ width: '100%', height: '100%' }} />
                </div>
                <h2 className="font-serif" style={{ fontSize: 14.5, fontWeight: 700, color: '#1C2237', marginBottom: 2 }}>
                  {partner.name}
                </h2>
                <p style={{ fontSize: 11.5, color: '#5C6378', lineHeight: 1.3, marginBottom: 8 }}>
                  {partner.role}
                </p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 11, color: '#8A90A2' }}>{partner.location}</span>
                <span
                  style={{
                    width: 26,
                    height: 26,
                    borderRadius: 9999,
                    backgroundColor: '#FBB13C',
                    color: '#1C2237',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <ArrowRight size={13} />
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
