import { Home, Briefcase, Calendar, User } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', Icon: Home },
  { id: 'services', label: 'Services', Icon: Briefcase },
  { id: 'bookings', label: 'My Bookings', Icon: Calendar },
  { id: 'account', label: 'Account', Icon: User },
];

export default function BottomNav({ activeTab, onNavigate }) {
  return (
    <nav
      aria-label="Primary Navigation"
      style={{
        position: 'absolute',
        bottom: 16,
        left: 16,
        right: 16,
        backgroundColor: '#FFFFFF',
        borderRadius: 9999,
        padding: '6px 8px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        boxShadow: '0 10px 30px rgba(28, 34, 55, 0.14)',
        border: '1px solid rgba(28, 34, 55, 0.06)',
        zIndex: 50,
      }}
    >
      {NAV_ITEMS.map(({ id, label, Icon }) => {
        const isActive = activeTab === id;
        return (
          <button
            key={id}
            onClick={() => onNavigate(id)}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 3,
              padding: '8px 2px',
              borderRadius: 9999,
              border: 'none',
              cursor: 'pointer',
              backgroundColor: isActive ? '#1C2237' : 'transparent',
              color: isActive ? '#FFFFFF' : '#5C6378',
              transition: 'all 0.2s ease',
            }}
          >
            <Icon size={18} strokeWidth={isActive ? 2.2 : 1.75} />
            <span
              style={{
                fontSize: 'var(--text-nav)',
                fontWeight: 600,
                letterSpacing: '0.01em',
                whiteSpace: 'nowrap',
              }}
            >
              {label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
