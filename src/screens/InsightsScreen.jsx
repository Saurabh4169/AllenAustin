import { useState } from 'react';
import { Search, Bookmark } from 'lucide-react';
import { INSIGHTS } from '../data/allenAustinData';
import LazyImage from '../components/LazyImage';
import ScreenHeader from '../components/ScreenHeader';

const CATEGORIES = ['All', 'Culture', 'Governance', 'Leadership'];

export default function InsightsScreen({ onSelectInsight, savedIds, initialQuery = '' }) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState('All');

  const filtered = INSIGHTS.filter((item) => {
    const matchesCategory = category === 'All' || item.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="screen-scroll fade-in">
      <ScreenHeader title="Insights" />

      <div style={{ padding: '4px 20px 20px' }}>
        {/* Search */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            backgroundColor: '#FFFFFF',
            borderRadius: 9999,
            padding: '10px 16px',
            border: '1px solid var(--border-subtle)',
            boxShadow: '0 2px 10px rgba(28,34,55,0.04)',
            marginBottom: 14,
          }}
        >
          <Search size={16} color="#8A90A2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search TPL Insights..."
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

        {/* Category Filters */}
        <div
          className="no-scrollbar"
          style={{ display: 'flex', gap: 8, overflowX: 'auto', marginBottom: 16, paddingBottom: 2 }}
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

        {/* Featured Article */}
        {category === 'All' && !query.trim() && INSIGHTS[0] && (
          <div
            onClick={() => onSelectInsight(INSIGHTS[0])}
            style={{
              backgroundColor: '#1C2237',
              color: '#FFFFFF',
              borderRadius: 14,
              padding: 16,
              marginBottom: 16,
              cursor: 'pointer',
            }}
          >
            <span
              style={{
                display: 'inline-block',
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                backgroundColor: '#FBB13C',
                color: '#1C2237',
                padding: '3px 9px',
                borderRadius: 9999,
                marginBottom: 8,
              }}
            >
              Featured
            </span>
            <h2 className="font-serif" style={{ fontSize: 18, fontWeight: 700, lineHeight: 1.25, marginBottom: 6 }}>
              {INSIGHTS[0].title}
            </h2>
            <p style={{ fontSize: 12.5, color: 'rgba(255,255,255,0.78)', lineHeight: 1.45 }}>
              {INSIGHTS[0].summary}
            </p>
          </div>
        )}

        {/* Articles */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {filtered.map((item) => {
            const isSaved = savedIds.includes(item.id);
            return (
              <div
                key={item.id}
                onClick={() => onSelectInsight(item)}
                className="card"
                style={{ padding: 12, cursor: 'pointer' }}
              >
                <div style={{ position: 'relative', height: 140, borderRadius: 14, overflow: 'hidden', marginBottom: 12 }}>
                  <LazyImage src={item.image} alt={item.title} style={{ width: '100%', height: '100%' }} />
                  <span
                    style={{
                      position: 'absolute',
                      top: 10,
                      left: 10,
                      backgroundColor: 'rgba(28,34,55,0.85)',
                      color: '#FFFFFF',
                      fontSize: 10.5,
                      fontWeight: 600,
                      padding: '4px 10px',
                      borderRadius: 9999,
                    }}
                  >
                    {item.category}
                  </span>
                  {isSaved && (
                    <span
                      style={{
                        position: 'absolute',
                        top: 10,
                        right: 10,
                        backgroundColor: '#FBB13C',
                        color: '#1C2237',
                        width: 28,
                        height: 28,
                        borderRadius: 9999,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Bookmark size={14} fill="#1C2237" />
                    </span>
                  )}
                </div>
                <h2 className="font-serif" style={{ fontSize: 17, fontWeight: 700, color: '#1C2237', lineHeight: 1.3, marginBottom: 6 }}>
                  {item.title}
                </h2>
                <p style={{ fontSize: 13, color: '#5C6378', lineHeight: 1.45, marginBottom: 8 }}>
                  {item.summary}
                </p>
                <p style={{ fontSize: 11.5, color: '#8A90A2' }}>
                  {item.date} · {item.readTime}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
