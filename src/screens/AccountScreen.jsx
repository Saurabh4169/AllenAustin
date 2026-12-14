import { useState } from 'react';
import {
  Calendar,
  Compass,
  Building2,
  FileQuestion,
  Users,
  BookOpen,
  Bookmark,
  MessageSquare,
  Settings,
  Coffee,
  Star,
  ShieldCheck,
  Mail,
  CheckCircle2,
  LogOut,
  LogIn,
  ChevronRight,
  Pencil,
  Camera,
  X,
  User,
} from 'lucide-react';
import ScreenHeader from '../components/ScreenHeader';

export default function AccountScreen({
  userEmail,
  savedCount,
  onOpenBookings,
  onOpenApproach,
  onOpenIndustries,
  onOpenBreakfast,
  onOpenHelp,
  onOpenTeam,
  onOpenContact,
  onOpenInsights,
  onOpenReviews,
  onOpenPrivacy,
  onOpenSettings,
  onSignOut,
  onSignIn,
}) {
  const isGuest = !userEmail;
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterJoined, setNewsletterJoined] = useState(false);
  const [displayName, setDisplayName] = useState(isGuest ? 'Guest User' : 'Executive Member');
  const [displayEmail, setDisplayEmail] = useState(userEmail || 'test@gmail.com');
  const [displayPhone, setDisplayPhone] = useState('+1 (713) 555-0148');
  const [displayCompany, setDisplayCompany] = useState('Board / CEO');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [editingProfile, setEditingProfile] = useState(false);
  const [draftName, setDraftName] = useState(displayName);
  const [draftEmail, setDraftEmail] = useState(displayEmail);
  const [draftPhone, setDraftPhone] = useState(displayPhone);
  const [draftCompany, setDraftCompany] = useState(displayCompany);

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setAvatarUrl(String(reader.result || ''));
    reader.readAsDataURL(file);
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (draftName.trim()) setDisplayName(draftName.trim());
    if (draftEmail.trim()) setDisplayEmail(draftEmail.trim());
    if (draftPhone.trim()) setDisplayPhone(draftPhone.trim());
    if (draftCompany.trim()) setDisplayCompany(draftCompany.trim());
    setEditingProfile(false);
  };

  const menuItems = [
    { label: 'My Bookings', Icon: Calendar, action: onOpenBookings },
    { label: 'Leadership Breakfast', Icon: Coffee, action: onOpenBreakfast },
    { label: 'Our Approach', Icon: Compass, action: onOpenApproach },
    { label: 'Industries', Icon: Building2, action: onOpenIndustries },
    { label: 'Raise / Track Query', Icon: FileQuestion, action: () => onOpenHelp('query') },
    { label: 'Our Team', Icon: Users, action: onOpenTeam },
    { label: 'Insights', Icon: BookOpen, action: onOpenInsights },
    { label: 'Saved Insights', badge: savedCount > 0 ? String(savedCount) : null, Icon: Bookmark, action: onOpenInsights },
    { label: 'Client Reviews', Icon: Star, action: onOpenReviews },
    { label: 'Privacy Policy', Icon: ShieldCheck, action: onOpenPrivacy },
    { label: 'Contact Us', Icon: MessageSquare, action: onOpenContact },
    { label: 'Settings', Icon: Settings, action: onOpenSettings },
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
              overflow: 'hidden',
            }}
          >
            {avatarUrl ? (
              <img src={avatarUrl} alt={displayName} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              <User size={24} />
            )}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <h2 className="font-serif" style={{ fontSize: 18, fontWeight: 700, color: '#1C2237', marginBottom: 2 }}>
              {displayName}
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
              {isGuest ? 'Browsing Allen Austin' : displayEmail}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setDraftName(displayName);
              setDraftEmail(displayEmail);
              setDraftPhone(displayPhone);
              setDraftCompany(displayCompany);
              setEditingProfile(true);
            }}
            aria-label="Edit profile"
            style={{
              width: 34,
              height: 34,
              borderRadius: 9999,
              border: '1px solid var(--border-subtle)',
              backgroundColor: '#FFFFFF',
              color: '#1C2237',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            <Pencil size={15} />
          </button>
        </div>

        {/* Edit Profile Modal */}
        {editingProfile && (
          <form onSubmit={handleSaveProfile} className="card" style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <p style={{ fontSize: 14, fontWeight: 700, color: '#1C2237' }}>Edit Profile</p>
              <button
                type="button"
                onClick={() => setEditingProfile(false)}
                style={{ background: 'none', border: 'none', color: '#8A90A2', cursor: 'pointer' }}
              >
                <X size={16} />
              </button>
            </div>
            <label
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                fontSize: 13,
                fontWeight: 600,
                color: '#1C2237',
                cursor: 'pointer',
              }}
            >
              <Camera size={16} color="#FBB13C" />
              <span>Upload Profile Photo</span>
              <input type="file" accept="image/*" onChange={handlePhotoChange} style={{ display: 'none' }} />
            </label>
            <input
              type="text"
              value={draftName}
              onChange={(e) => setDraftName(e.target.value)}
              placeholder="Full name"
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: 10,
                border: '1px solid var(--border-subtle)',
                fontSize: 13.5,
                outline: 'none',
              }}
            />
            <input
              type="email"
              value={draftEmail}
              onChange={(e) => setDraftEmail(e.target.value)}
              placeholder="Email address"
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: 10,
                border: '1px solid var(--border-subtle)',
                fontSize: 13.5,
                outline: 'none',
              }}
            />
            <input
              type="tel"
              value={draftPhone}
              onChange={(e) => setDraftPhone(e.target.value)}
              placeholder="Phone number"
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: 10,
                border: '1px solid var(--border-subtle)',
                fontSize: 13.5,
                outline: 'none',
              }}
            />
            <input
              type="text"
              value={draftCompany}
              onChange={(e) => setDraftCompany(e.target.value)}
              placeholder="Company / Role"
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: 10,
                border: '1px solid var(--border-subtle)',
                fontSize: 13.5,
                outline: 'none',
              }}
            />
            <button type="submit" className="btn-primary" style={{ width: '100%', padding: '10px 16px', fontSize: 13.5 }}>
              Save Profile
            </button>
          </form>
        )}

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

        {/* Newsletter Signup */}
        <div className="card" style={{ padding: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <Mail size={15} color="#FBB13C" />
            <p style={{ fontSize: 13.5, fontWeight: 700, color: '#1C2237' }}>TPL Insights Newsletter</p>
          </div>
          {newsletterJoined ? (
            <p style={{ fontSize: 12.5, color: '#15803D', display: 'flex', alignItems: 'center', gap: 5 }}>
              <CheckCircle2 size={14} /> Subscribed to weekly insights
            </p>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newsletterEmail.trim()) return;
                setNewsletterJoined(true);
              }}
              style={{ display: 'flex', gap: 8 }}
            >
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Work email"
                style={{
                  flex: 1,
                  padding: '9px 12px',
                  borderRadius: 9999,
                  border: '1px solid var(--border-subtle)',
                  fontSize: 13,
                  outline: 'none',
                }}
              />
              <button
                type="submit"
                style={{
                  backgroundColor: '#1C2237',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: 9999,
                  padding: '9px 14px',
                  fontSize: 12.5,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Join
              </button>
            </form>
          )}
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
