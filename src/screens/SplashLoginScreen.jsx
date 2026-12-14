import { useEffect, useState } from 'react';
import { Eye, EyeOff, Lock, Mail, Phone } from 'lucide-react';
import logo from '../assets/logo.png';
import { IMAGES } from '../data/allenAustinData';

export default function SplashLoginScreen({ onLogin, onGuest }) {
  const [showSplash, setShowSplash] = useState(true);
  const [mode, setMode] = useState('signin'); // 'signin' | 'signup'
  const [method, setMethod] = useState('email'); // 'email' | 'phone'
  const [email, setEmail] = useState('test@gmail.com');
  const [phone, setPhone] = useState('(713) 555-0148');
  const [password, setPassword] = useState('••••••••');
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 1400);
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const identifier = method === 'email' ? (email.trim() || 'test@gmail.com') : (phone.trim() || '(713) 555-0148');
    onLogin(identifier);
  };

  if (showSplash) {
    return (
      <div
        className="fade-in"
        style={{
          flex: 1,
          position: 'relative',
          backgroundColor: '#1C2237',
          color: '#FFFFFF',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 32,
          overflow: 'hidden',
        }}
      >
        <img
          src={IMAGES.houstonHero}
          alt=""
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 0.22,
          }}
        />
        <div
          style={{
            position: 'relative',
            zIndex: 2,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
          }}
        >
          <img
            src={logo}
            alt="Allen Austin"
            style={{ height: 34, width: 'auto', objectFit: 'contain', marginBottom: 18 }}
          />
          <p
            style={{
              fontSize: 11.5,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: '#FBB13C',
              fontWeight: 600,
              marginBottom: 28,
            }}
          >
            Houston, TX · Est. 1996
          </p>
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: 9999,
              border: '2.5px solid rgba(251, 177, 60, 0.22)',
              borderTopColor: '#FBB13C',
              animation: 'spin 0.8s linear infinite',
            }}
          />
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
      </div>
    );
  }

  return (
    <div
      className="fade-in"
      style={{
        flex: 1,
        backgroundColor: '#1C2237',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      {/* Top Navy Header */}
      <div style={{ padding: '28px 22px 26px', color: '#FFFFFF' }}>
        <img
          src={logo}
          alt="Allen Austin"
          style={{ height: 22, width: 'auto', objectFit: 'contain', marginBottom: 18 }}
        />
        <h1 className="font-serif" style={{ fontSize: 25, fontWeight: 700, lineHeight: 1.2, marginBottom: 5 }}>
          Executive Search &amp; <span style={{ color: '#FBB13C' }}>Advisory</span>
        </h1>
        <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.82)' }}>
          Boards and CEOs trust us, 30 years.
        </p>
      </div>

      {/* Rounded White Sheet */}
      <div
        style={{
          flex: 1,
          backgroundColor: '#FFFFFF',
          borderTopLeftRadius: 28,
          borderTopRightRadius: 28,
          padding: '24px 22px 28px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div>
          {/* Title + Sign In / Sign Up Pill */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 18,
            }}
          >
            <h2 className="font-serif" style={{ fontSize: 22, fontWeight: 700, color: '#1C2237' }}>
              {mode === 'signin' ? 'Sign In' : 'Sign Up'}
            </h2>
            <div
              style={{
                display: 'inline-flex',
                backgroundColor: '#F4F4F6',
                borderRadius: 9999,
                padding: 3,
              }}
            >
              {['signin', 'signup'].map((m) => {
                const active = mode === m;
                return (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMode(m)}
                    style={{
                      padding: '6px 14px',
                      borderRadius: 9999,
                      border: 'none',
                      backgroundColor: active ? '#1C2237' : 'transparent',
                      color: active ? '#FFFFFF' : '#5C6378',
                      fontSize: 12,
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    {m === 'signin' ? 'Sign In' : 'Sign Up'}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Email / Phone Segmented Control */}
          <div
            style={{
              display: 'flex',
              backgroundColor: '#F4F4F6',
              borderRadius: 14,
              padding: 4,
              marginBottom: 16,
            }}
          >
            {[
              { id: 'email', label: 'Email Address' },
              { id: 'phone', label: 'Phone Number' },
            ].map((tab) => {
              const active = method === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setMethod(tab.id)}
                  style={{
                    flex: 1,
                    padding: '9px 10px',
                    borderRadius: 10,
                    border: 'none',
                    backgroundColor: active ? '#FFFFFF' : 'transparent',
                    color: active ? '#1C2237' : '#5C6378',
                    fontSize: 13,
                    fontWeight: 600,
                    cursor: 'pointer',
                    boxShadow: active ? '0 2px 6px rgba(28,34,55,0.06)' : 'none',
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                border: '1px solid var(--border-subtle)',
                borderRadius: 14,
                padding: '12px 14px',
                backgroundColor: '#FFFFFF',
              }}
            >
              {method === 'email' ? <Mail size={17} color="#FBB13C" /> : <Phone size={17} color="#FBB13C" />}
              <input
                type={method === 'email' ? 'email' : 'tel'}
                value={method === 'email' ? email : phone}
                onChange={(e) => (method === 'email' ? setEmail(e.target.value) : setPhone(e.target.value))}
                placeholder={method === 'email' ? 'test@gmail.com' : '(713) 555-0148'}
                style={{
                  flex: 1,
                  border: 'none',
                  outline: 'none',
                  fontSize: 14,
                  color: '#1C2237',
                  background: 'transparent',
                }}
              />
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                border: '1px solid var(--border-subtle)',
                borderRadius: 14,
                padding: '12px 14px',
                backgroundColor: '#FFFFFF',
              }}
            >
              <Lock size={17} color="#FBB13C" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                style={{
                  flex: 1,
                  border: 'none',
                  outline: 'none',
                  fontSize: 14,
                  color: '#1C2237',
                  background: 'transparent',
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label="Toggle password visibility"
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#8A90A2',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>

            <button
              type="submit"
              className="btn-gold"
              style={{ width: '100%', marginTop: 6, borderRadius: 14 }}
            >
              Continue
            </button>
          </form>
        </div>

        <button
          type="button"
          onClick={onGuest}
          style={{
            background: 'none',
            border: 'none',
            color: '#1C2237',
            fontSize: 13.5,
            fontWeight: 600,
            cursor: 'pointer',
            padding: '8px 0',
          }}
        >
          Browse as Guest →
        </button>
      </div>
    </div>
  );
}
