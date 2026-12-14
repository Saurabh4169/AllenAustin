import { useState } from 'react';
import { MapPin, Search, ArrowRight, ChevronRight } from 'lucide-react';
import logo from '../assets/logo.png';
import heroVideo from '../assets/hero-houston-web.mp4';
import { IMAGES, SERVICES, INSIGHTS, TEAM } from '../data/allenAustinData';
import LazyImage from '../components/LazyImage';

const TABS = ['Services', 'Insights', 'Team'];

export default function HomeScreen({
  onNavigate,
  onSelectService,
  onSelectInsight,
  onSelectPartner,
  onOpenContact,
  onSearchSubmit,
}) {
  const [activeTab, setActiveTab] = useState('Services');
  const [query, setQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (onSearchSubmit) {
      onSearchSubmit(query);
    }
  };

  return (
    <div className="screen-scroll fade-in">
      {/* Fixed/Sticky Top Bar: Logo left, Houston, TX pill right */}
      <div
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 40,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '16px 20px 12px',
          marginBottom: -58,
          backgroundColor: 'rgba(28, 34, 55, 0.86)',
          backdropFilter: 'blur(8px)',
        }}
      >
        <img
          src={logo}
          alt="Allen Austin"
          style={{ height: 18, width: 'auto', objectFit: 'contain' }}
        />
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 5,
            backgroundColor: 'rgba(28, 34, 55, 0.72)',
            border: '1px solid rgba(255, 255, 255, 0.18)',
            borderRadius: 9999,
            padding: '6px 12px',
            color: '#FFFFFF',
            fontSize: 11.5,
            fontWeight: 500,
          }}
        >
          <MapPin size={12} color="#FBB13C" />
          <span>Houston, TX</span>
        </div>
      </div>

      {/* 1. Fixed/Sticky City video hero */}
      <div
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 1,
          height: 290,
          overflow: 'hidden',
          backgroundColor: '#1C2237',
        }}
      >
        <video
          src={heroVideo}
          poster={IMAGES.houstonHero}
          autoPlay
          muted
          loop
          playsInline
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
          }}
        />

        {/* 2 & 3. Headline + Small line */}
        <div
          style={{
            position: 'absolute',
            left: 20,
            right: 20,
            bottom: 46,
          }}
        >
          <h1
            className="font-serif"
            style={{
              fontSize: 'var(--text-hero)',
              lineHeight: 1.1,
              fontWeight: 700,
              letterSpacing: '-0.01em',
              color: '#FFFFFF',
              textShadow: '0 2px 14px rgba(0, 0, 0, 0.65)',
              marginBottom: 8,
            }}
          >
            Who is the right leader
            <br />
            <span style={{ color: '#FBB13C' }}>for your culture?</span>
          </h1>
          <p
            style={{
              fontSize: 'var(--text-hero-sub)',
              color: 'rgba(255,255,255,0.92)',
              fontWeight: 600,
              textShadow: '0 1px 8px rgba(0, 0, 0, 0.65)',
            }}
          >
            Boards and CEOs trust us, 30 years
          </p>
        </div>
      </div>

      {/* Curvy white sheet overlapping the bottom of the hero */}
      <div
        style={{
          backgroundColor: '#FFFFFF',
          borderTopLeftRadius: 36,
          borderTopRightRadius: 36,
          marginTop: -32,
          paddingTop: 18,
          position: 'relative',
          zIndex: 10,
          boxShadow: '0 -8px 24px rgba(28, 34, 55, 0.14)',
          transition: 'border-radius 0.25s ease',
        }}
      >
        {/* 4. Rounded search bar that sticks below top bar on scroll */}
        <div
          style={{
            padding: '6px 20px 10px',
            position: 'sticky',
            top: 56,
            zIndex: 30,
          }}
        >
        <form
          onSubmit={handleSearch}
          style={{
            display: 'flex',
            alignItems: 'center',
            backgroundColor: '#FFFFFF',
            borderRadius: 9999,
            padding: '6px 6px 6px 16px',
            boxShadow: '0 8px 24px rgba(28, 34, 55, 0.12)',
            border: '1px solid rgba(28, 34, 55, 0.06)',
          }}
        >
          <Search size={17} color="#8A90A2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search services, insights, partners..."
            style={{
              flex: 1,
              border: 'none',
              outline: 'none',
              background: 'transparent',
              fontSize: 13.5,
              color: '#1C2237',
              padding: '8px 10px',
            }}
          />
          <button
            type="submit"
            aria-label="Search"
            style={{
              width: 38,
              height: 38,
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
            <ArrowRight size={17} strokeWidth={2.2} />
          </button>
        </form>
      </div>

        {/* 5. Underline tabs: Services, Insights, Team */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-around',
          padding: '0 20px',
          borderBottom: '1px solid rgba(28, 34, 55, 0.08)',
        }}
      >
        {TABS.map((tab) => {
          const active = activeTab === tab;
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                background: 'none',
                border: 'none',
                padding: '10px 12px',
                fontSize: 13.5,
                fontWeight: active ? 600 : 500,
                color: active ? '#1C2237' : '#8A90A2',
                borderBottom: active ? '2.5px solid #1C2237' : '2.5px solid transparent',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* 6. Section title with "View all", then two image cards per row */}
      <div style={{ padding: '20px 20px 0' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 14,
          }}
        >
          <h2 className="font-serif" style={{ fontSize: 'var(--text-section)', fontWeight: 700, color: '#1C2237' }}>
            {activeTab === 'Services'
              ? 'Core Capabilities'
              : activeTab === 'Insights'
              ? 'Featured Insights'
              : 'Leadership'}
          </h2>
          <button
            onClick={() => onNavigate(activeTab.toLowerCase())}
            style={{
              background: 'none',
              border: 'none',
              fontSize: 12.5,
              fontWeight: 600,
              color: '#5C6378',
              cursor: 'pointer',
            }}
          >
            View all
          </button>
        </div>

        {activeTab === 'Services' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {SERVICES.slice(0, 2).map((service) => (
              <div
                key={service.id}
                onClick={() => onSelectService(service)}
                className="card"
                style={{ overflow: 'hidden', cursor: 'pointer', padding: 10 }}
              >
                <div style={{ position: 'relative', height: 105, borderRadius: 6, overflow: 'hidden', marginBottom: 10 }}>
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
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
                  <span style={{ fontSize: 13.5, fontWeight: 600, color: '#1C2237', lineHeight: 1.25 }}>
                    {service.title}
                  </span>
                  <span
                    style={{
                      width: 28,
                      height: 28,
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
        )}

        {activeTab === 'Insights' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {INSIGHTS.slice(0, 2).map((item) => (
              <div
                key={item.id}
                onClick={() => onSelectInsight(item)}
                className="card"
                style={{ overflow: 'hidden', cursor: 'pointer', padding: 10 }}
              >
                <div style={{ position: 'relative', height: 105, borderRadius: 6, overflow: 'hidden', marginBottom: 10 }}>
                  <LazyImage src={item.image} alt={item.title} style={{ width: '100%', height: '100%' }} />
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
                    {item.category}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
                  <span
                    style={{
                      fontSize: 12.5,
                      fontWeight: 600,
                      color: '#1C2237',
                      lineHeight: 1.25,
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    }}
                  >
                    {item.title}
                  </span>
                  <span
                    style={{
                      width: 28,
                      height: 28,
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
        )}

        {activeTab === 'Team' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {TEAM.map((partner) => (
              <div
                key={partner.id}
                onClick={() => onSelectPartner(partner)}
                className="card"
                style={{ overflow: 'hidden', cursor: 'pointer', padding: 10 }}
              >
                <div style={{ position: 'relative', height: 105, borderRadius: 6, overflow: 'hidden', marginBottom: 10 }}>
                  <LazyImage src={partner.image} alt={partner.name} style={{ width: '100%', height: '100%' }} />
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
                    {partner.location}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
                  <span style={{ fontSize: 13.5, fontWeight: 600, color: '#1C2237' }}>
                    {partner.name}
                  </span>
                  <span
                    style={{
                      width: 28,
                      height: 28,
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
        )}
      </div>

      {/* 7. "Latest Insights" card with two rows: thumbnail, title, date */}
      <div style={{ padding: '18px 20px 0' }}>
        <div className="card" style={{ padding: 16 }}>
          <p
            style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: '#8A90A2',
              marginBottom: 12,
            }}
          >
            Latest Insights
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {INSIGHTS.slice(0, 2).map((item) => (
              <div
                key={item.id}
                onClick={() => onSelectInsight(item)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  cursor: 'pointer',
                }}
              >
                <LazyImage
                  src={item.image}
                  alt={item.title}
                  style={{ width: 52, height: 52, borderRadius: 12, flexShrink: 0 }}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p
                    style={{
                      fontSize: 'var(--text-card)',
                      fontWeight: 500,
                      color: '#1C2237',
                      lineHeight: 1.3,
                      marginBottom: 3,
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    }}
                  >
                    {item.title}
                  </p>
                  <p style={{ fontSize: 'var(--text-secondary)', color: '#8A90A2' }}>{item.date}</p>
                </div>
                <ChevronRight size={16} color="#8A90A2" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 8. Navy banner: "Start a confidential conversation", opens Contact */}
      <div style={{ padding: '16px 20px 12px' }}>
        <button
          onClick={() => onOpenContact()}
          style={{
            width: '100%',
            backgroundColor: '#1C2237',
            color: '#FFFFFF',
            borderRadius: 20,
            padding: '18px 20px',
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            cursor: 'pointer',
            textAlign: 'left',
            boxShadow: '0 8px 20px rgba(28, 34, 55, 0.16)',
          }}
        >
          <div>
            <p className="font-serif" style={{ fontSize: 16.5, fontWeight: 700, marginBottom: 3 }}>
              Start a confidential conversation
            </p>
            <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.72)' }}>
              Connect with our Houston advisory team
            </p>
          </div>
          <span
            style={{
              width: 34,
              height: 34,
              borderRadius: 9999,
              backgroundColor: '#FBB13C',
              color: '#1C2237',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <ArrowRight size={16} strokeWidth={2.2} />
          </span>
        </button>
      </div>
      </div>
    </div>
  );
}
