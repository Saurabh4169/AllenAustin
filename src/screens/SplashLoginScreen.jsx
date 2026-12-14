import { useState } from 'react';
import { ArrowRight, Mail, ShieldCheck } from 'lucide-react';
import logo from '../assets/logo.png';
import { IMAGES } from '../data/allenAustinData';

export default function SplashLoginScreen({ onLogin, onGuest }) {
  const [email, setEmail] = useState('test@gmail.com');

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(email.trim() || 'test@gmail.com');
  };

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
        justifyContent: 'space-between',
        padding: '48px 24px 32px',
        overflow: 'hidden',
      }}
    >
      {/* Subtle Houston skyline backdrop */}
      <img
        src={IMAGES.houstonHero}
        alt=""
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          opacity: 0.28,
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(28,34,55,0.85) 0%, rgba(28,34,55,0.75) 45%, rgba(20,25,41,0.98) 100%)',
        }}
      />

      {/* Top Brand & Headline */}
      <div style={{ position: 'relative', zIndex: 2 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 44,
          }}
        >
          <img
            src={logo}
            alt="Allen Austin"
            style={{ height: 24, width: 'auto', objectFit: 'contain' }}
          />
          <span
            style={{
              fontSize: 11,
              fontWeight: 600,
              color: '#FBB13C',
              backgroundColor: 'rgba(251, 177, 60, 0.14)',
              border: '1px solid rgba(251, 177, 60, 0.3)',
              padding: '5px 10px',
              borderRadius: 9999,
            }}
          >
            Houston, TX
          </span>
        </div>

        <p
          style={{
            fontSize: 11.5,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: '#FBB13C',
            fontWeight: 600,
            marginBottom: 12,
          }}
        >
          Est. 1996 · 30 Years of Trust
        </p>
        <h1
          className="font-serif"
          style={{
            fontSize: 34,
            lineHeight: 1.14,
            fontWeight: 700,
            marginBottom: 14,
          }}
        >
          Executive Search &amp;{' '}
          <span style={{ color: '#FBB13C' }}>Leadership Advisory</span>
        </h1>
        <p style={{ fontSize: 14.5, color: 'rgba(255,255,255,0.78)', lineHeight: 1.55 }}>
          Confidential counsel for boards, CEOs, and founders.
        </p>
      </div>

      {/* Bottom Frosted Glass Login Card */}
      <form
        onSubmit={handleSubmit}
        style={{
          position: 'relative',
          zIndex: 2,
          backgroundColor: 'rgba(255, 255, 255, 0.07)',
          backdropFilter: 'blur(14px)',
          border: '1px solid rgba(255, 255, 255, 0.14)',
          borderRadius: 24,
          padding: 18,
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
          <ShieldCheck size={14} color="#FBB13C" />
          <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.8)', fontWeight: 500 }}>
            Client &amp; Board Portal
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            backgroundColor: 'rgba(28, 34, 55, 0.72)',
            border: '1px solid rgba(255,255,255,0.16)',
            borderRadius: 9999,
            padding: '6px 8px 6px 16px',
          }}
        >
          <Mail size={17} color="#FBB13C" />
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: '#FFFFFF',
              fontSize: 14,
              padding: '9px 0',
            }}
          />
          <button
            type="submit"
            aria-label="Sign in with email"
            style={{
              width: 40,
              height: 40,
              borderRadius: 9999,
              border: 'none',
              backgroundColor: '#FBB13C',
              color: '#1C2237',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <ArrowRight size={18} strokeWidth={2.2} />
          </button>
        </div>

        <button
          type="submit"
          className="btn-gold"
          style={{ width: '100%', padding: '13px 20px', fontSize: 14.5 }}
        >
          Sign in
        </button>

        <button
          type="button"
          onClick={onGuest}
          style={{
            background: 'transparent',
            border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: 9999,
            color: 'rgba(255,255,255,0.88)',
            padding: '12px 20px',
            fontSize: 13.5,
            fontWeight: 500,
            cursor: 'pointer',
          }}
        >
          Continue as guest
        </button>
      </form>
    </div>
  );
}
