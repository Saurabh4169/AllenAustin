import { useState } from 'react';
import { ArrowRight, Compass, Search } from 'lucide-react';
import { SERVICES } from '../data/allenAustinData';
import LazyImage from '../components/LazyImage';
import ScreenHeader from '../components/ScreenHeader';

const CATEGORIES = ['All', 'Search', 'Assessment', 'Advisory', 'Culture'];

function getServiceCategory(service) {
  if (service.id === 'executive-search') return 'Search';
  if (service.id === 'leadership-assessment') return 'Assessment';
  if (service.id === 'culture-performance') return 'Culture';
  return 'Advisory';
}

export default function ServicesScreen({ onSelectService, onOpenApproach }) {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = SERVICES.filter((service) => {
    const cat = getServiceCategory(service);
    const matchesCategory = activeCategory === 'All' || cat === activeCategory;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      service.title.toLowerCase().includes(q) ||
      service.subtitle.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="screen-scroll fade-in">
      <ScreenHeader
        title="Services"
        subtitle="Executive search & leadership advisory in Houston"
        rightAction={
          <button
            onClick={onOpenApproach}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '7px 12px',
              borderRadius: 9999,
              border: '1px solid rgba(28,34,55,0.12)',
              backgroundColor: '#1C2237',
              color: '#FFFFFF',
              fontSize: 12,
              fontWeight: 600,
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            <Compass size={13} color="#FBB13C" />
            <span>Our Approach</span>
          </button>
        }
      />

      {/* Search Bar */}
      <div style={{ padding: '14px 20px 14px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            backgroundColor: '#FFFFFF',
            borderRadius: 9999,
            padding: '11px 16px',
            border: '1px solid var(--border-subtle)',
            boxShadow: '0 2px 10px rgba(28,34,55,0.04)',
          }}
        >
          <Search size={16} color="#8A90A2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search services..."
            style={{
              flex: 1,
              border: 'none',
              outline: 'none',
              background: 'transparent',
              fontSize: 13.5,
              color: '#1C2237',
            }}
          />
        </div>
      </div>

      {/* Category Pills */}
      <div
        className="no-scrollbar"
        style={{
          display: 'flex',
          flexWrap: 'nowrap',
          overflowX: 'auto',
          gap: 8,
          padding: '0 20px 16px',
        }}
      >
        {CATEGORIES.map((cat) => {
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                padding: '7px 15px',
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

      {/* 2-Column Grid */}
      <div style={{ padding: '0 20px 20px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {filtered.map((service) => (
          <div
            key={service.id}
            onClick={() => onSelectService(service)}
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
              <div
                style={{
                  position: 'relative',
                  height: 104,
                  borderRadius: 6,
                  overflow: 'hidden',
                  marginBottom: 10,
                }}
              >
                <LazyImage
                  src={service.image}
                  alt={service.title}
                  style={{ width: '100%', height: '100%' }}
                />
                <span
                  style={{
                    position: 'absolute',
                    top: 8,
                    left: 8,
                    backgroundColor: 'rgba(28,34,55,0.85)',
                    color: '#FFFFFF',
                    fontSize: 10,
                    fontWeight: 600,
                    padding: '4px 8px',
                    borderRadius: 9999,
                  }}
                >
                  {service.badge}
                </span>
              </div>
              <h2
                style={{
                  fontSize: 14,
                  fontWeight: 700,
                  color: '#1C2237',
                  lineHeight: 1.25,
                  marginBottom: 4,
                }}
              >
                {service.title}
              </h2>
              <p
                style={{
                  fontSize: 11.5,
                  color: '#5C6378',
                  lineHeight: 1.35,
                  marginBottom: 10,
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                }}
              >
                {service.subtitle}
              </p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 12, fontWeight: 600, color: '#1C2237' }}>
                Explore
              </span>
              <span
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: 9999,
                  backgroundColor: '#FBB13C',
                  color: '#1C2237',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <ArrowRight size={14} strokeWidth={2.2} />
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
