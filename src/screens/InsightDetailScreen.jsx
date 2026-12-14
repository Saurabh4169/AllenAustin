import { useState } from 'react';
import { Bookmark, Check, Share2 } from 'lucide-react';
import LazyImage from '../components/LazyImage';
import ScreenHeader from '../components/ScreenHeader';

export default function InsightDetailScreen({ insight, isSaved, onToggleSave, onBack, onContact }) {
  const [copied, setCopied] = useState(false);

  if (!insight) return null;

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title: insight.title, text: insight.summary, url: window.location.href });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(`${insight.title} — Allen Austin`);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      // Ignore user-cancelled share
    }
  };

  return (
    <div className="screen-scroll fade-in">
      <ScreenHeader
        title="Article"
        onBack={onBack}
        rightAction={
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              onClick={handleShare}
              aria-label="Share insight"
              style={{
                width: 38,
                height: 38,
                borderRadius: 9999,
                border: '1px solid var(--border-subtle)',
                backgroundColor: '#FFFFFF',
                color: '#1C2237',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              {copied ? <Check size={16} color="#15803D" /> : <Share2 size={16} />}
            </button>
            <button
              onClick={() => onToggleSave(insight.id)}
              aria-label={isSaved ? 'Remove bookmark' : 'Save insight'}
              style={{
                width: 38,
                height: 38,
                borderRadius: 9999,
                border: '1px solid var(--border-subtle)',
                backgroundColor: isSaved ? '#FBB13C' : '#FFFFFF',
                color: '#1C2237',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <Bookmark size={17} fill={isSaved ? '#1C2237' : 'none'} />
            </button>
          </div>
        }
      />

      <div style={{ padding: '4px 20px 28px' }}>
        <div style={{ borderRadius: 20, overflow: 'hidden', height: 190, marginBottom: 16 }}>
          <LazyImage src={insight.image} alt={insight.title} style={{ width: '100%', height: '100%' }} />
        </div>

        <p style={{ fontSize: 12, fontWeight: 600, color: '#8A90A2', marginBottom: 8 }}>
          {insight.category} · {insight.readTime}
        </p>

        <h2 className="font-serif" style={{ fontSize: 23, fontWeight: 700, color: '#1C2237', lineHeight: 1.25, marginBottom: 14 }}>
          {insight.title}
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 24 }}>
          {insight.body.map((para, idx) => (
            <p key={idx} style={{ fontSize: 14.5, color: '#3F4659', lineHeight: 1.65 }}>
              {para}
            </p>
          ))}
        </div>

        <button onClick={() => onContact(insight.title)} className="btn-primary" style={{ width: '100%' }}>
          Discuss with our team
        </button>
      </div>
    </div>
  );
}
