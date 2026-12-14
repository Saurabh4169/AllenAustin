import { ArrowLeft } from 'lucide-react';

export default function ScreenHeader({ title, subtitle, onBack, rightAction }) {
  return (
    <header
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '16px 20px 12px',
        backgroundColor: 'var(--cream)',
        borderBottom: '1px solid var(--border-subtle)',
        position: 'sticky',
        top: 0,
        zIndex: 20,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
        {onBack && (
          <button
            onClick={onBack}
            aria-label="Go back"
            style={{
              width: 38,
              height: 38,
              borderRadius: 9999,
              border: '1px solid var(--border-subtle)',
              backgroundColor: '#FFFFFF',
              color: 'var(--navy)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 2px 8px rgba(28,34,55,0.05)',
              flexShrink: 0,
            }}
          >
            <ArrowLeft size={18} strokeWidth={2} />
          </button>
        )}
        <div style={{ minWidth: 0 }}>
          <h1
            className="font-serif"
            style={{
              fontSize: 22,
              fontWeight: 700,
              color: 'var(--navy)',
              lineHeight: 1.2,
            }}
          >
            {title}
          </h1>
          {subtitle && (
            <p
              style={{
                fontSize: 12.5,
                color: '#5C6378',
                marginTop: 2,
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {subtitle}
            </p>
          )}
        </div>
      </div>
      {rightAction || null}
    </header>
  );
}
