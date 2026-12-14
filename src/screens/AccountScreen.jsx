import {
  Calendar,
  FileQuestion,
  Headphones,
  Users,
  BookOpen,
  Bookmark,
  MessageSquare,
  Settings,
  LogOut,
  LogIn,
  ChevronRight,
  User,
} from 'lucide-react';
import ScreenHeader from '../components/ScreenHeader';

export default function AccountScreen({
  userEmail,
  savedCount,
  onOpenBookings,
  onOpenHelp,
  onOpenTeam,
  onOpenContact,
  onOpenInsights,
  onSignOut,
  onSignIn,
}) {
  const isGuest = !userEmail;

  const menuItems = [
    { label: 'My Bookings', Icon: Calendar, action: onOpenBookings },
    { label: 'Raise / Track Query', Icon: FileQuestion, action: () => onOpenHelp('query') },
    { label: 'Our Team', Icon: Users, action: onOpenTeam },
    { label: 'Insights', Icon: BookOpen, action: onOpenInsights },
    { label: 'Saved Insights', badge: savedCount > 0 ? String(savedCount) : null, Icon: Bookmark, action: onOpenInsights },
    { label: 'Contact Us', Icon: MessageSquare, action: onOpenContact },
    { label: 'Settings', Icon: Settings, action: () => {} },
  ];

  return (
    <div className="screen-scroll fade-in">
      <ScreenHeader title="Account" />

      <div style={{ padding: '4px 20px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* Profile Card */}
        <div className="card" style={{ padding: 18, display: 'flex', alignItems: 'center', gap: 14 }}>
          <div
            style={{
              width: 54,
              height: 54,
              borderRadius: 9999,
              backgroundColor: '#1C2237',
              color: '#FBB13C',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <User size={24} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <h2 className="font-serif" style={{ fontSize: 18, fontWeight: 700, color: '#1C2237', marginBottom: 2 }}>
              {isGuest ? 'Guest User' : 'Executive Member'}
            </h2>
            <p
              style={{
                fontSize: 13,
                color: '#5C6378',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {isGuest ? 'Browsing Allen Austin' : userEmail}
            </p>
          </div>
        </div>

        {isGuest && (
          <button onClick={onSignIn} className="btn-gold" style={{ width: '100%' }}>
            <LogIn size={17} />
            <span>Sign in</span>
          </button>
        )}

        {/* Menu */}
        <div className="card" style={{ overflow: 'hidden' }}>
          {menuItems.map(({ label, badge, Icon, action }, idx) => (
            <button
              key={label}
              onClick={action}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '15px 16px',
                background: 'transparent',
                border: 'none',
                borderBottom: idx < menuItems.length - 1 ? '1px solid var(--border-subtle)' : 'none',
                cursor: 'pointer',
                textAlign: 'left',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <Icon size={18} color="#1C2237" />
                <span style={{ fontSize: 14.5, fontWeight: 500, color: '#1C2237' }}>{label}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                {badge && (
                  <span
                    style={{
                      backgroundColor: 'rgba(251, 177, 60, 0.25)',
                      color: '#1C2237',
                      fontSize: 11.5,
                      fontWeight: 700,
                      padding: '2px 8px',
                      borderRadius: 9999,
                    }}
                  >
                    {badge}
                  </span>
                )}
                <ChevronRight size={16} color="#8A90A2" />
              </div>
            </button>
          ))}
        </div>

        {!isGuest && (
          <button
            onClick={onSignOut}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              padding: '14px 20px',
              borderRadius: 9999,
              border: '1px solid rgba(28,34,55,0.14)',
              backgroundColor: '#FFFFFF',
              color: '#1C2237',
              fontSize: 14,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
        )}
      </div>
    </div>
  );
}
