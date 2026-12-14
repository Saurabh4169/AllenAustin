import { useState } from 'react';
import { Calendar, ArrowRight } from 'lucide-react';
import { getBookings } from '../services/bookingService';
import { SERVICES } from '../data/allenAustinData';
import LazyImage from '../components/LazyImage';
import ScreenHeader from '../components/ScreenHeader';

const TABS = ['Upcoming', 'Past'];

const STATUS_COLORS = {
  Requested: { bg: 'rgba(251, 177, 60, 0.22)', text: '#1C2237' },
  Confirmed: { bg: 'rgba(22, 163, 74, 0.14)', text: '#15803D' },
  Completed: { bg: 'rgba(28, 34, 55, 0.1)', text: '#1C2237' },
  Cancelled: { bg: 'rgba(220, 38, 38, 0.12)', text: '#B91C1C' },
};

export default function MyBookingsScreen({ onSelectBooking, onBookConsultation }) {
  const [activeTab, setActiveTab] = useState('Upcoming');
  const bookings = getBookings();

  const filtered = bookings.filter((b) => {
    const isPast = b.status === 'Completed' || b.status === 'Cancelled';
    return activeTab === 'Upcoming' ? !isPast : isPast;
  });

  return (
    <div className="screen-scroll fade-in">
      <ScreenHeader title="My Bookings" />

      {/* Tabs */}
      <div
        style={{
          display: 'flex',
          borderBottom: '1px solid var(--border-subtle)',
          padding: '0 20px',
        }}
      >
        {TABS.map((tab) => {
          const active = activeTab === tab;
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                flex: 1,
                background: 'none',
                border: 'none',
                padding: '12px 0',
                fontSize: 13.5,
                fontWeight: active ? 600 : 500,
                color: active ? '#1C2237' : '#8A90A2',
                borderBottom: active ? '2.5px solid #1C2237' : '2.5px solid transparent',
                cursor: 'pointer',
              }}
            >
              {tab}
            </button>
          );
        })}
      </div>

      <div style={{ padding: '16px 20px 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {filtered.length === 0 ? (
          <div className="card" style={{ padding: '32px 20px', textAlign: 'center', marginTop: 12 }}>
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: 9999,
                backgroundColor: 'rgba(251, 177, 60, 0.22)',
                color: '#1C2237',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 14px',
              }}
            >
              <Calendar size={24} />
            </div>
            <h2 className="font-serif" style={{ fontSize: 19, fontWeight: 700, color: '#1C2237', marginBottom: 6 }}>
              No {activeTab.toLowerCase()} bookings
            </h2>
            <p style={{ fontSize: 13.5, color: '#5C6378', marginBottom: 18 }}>
              Schedule a 30-minute consultation with our Houston advisory team.
            </p>
            <button onClick={onBookConsultation} className="btn-primary" style={{ width: '100%' }}>
              Book a Consultation
            </button>
          </div>
        ) : (
          filtered.map((booking) => {
            const badge = STATUS_COLORS[booking.status] || STATUS_COLORS.Requested;
            const serviceObj = SERVICES.find((s) => s.title === booking.service) || SERVICES[0];
            return (
              <div
                key={booking.id}
                onClick={() => onSelectBooking(booking)}
                className="card"
                style={{
                  padding: 12,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                }}
              >
                <LazyImage
                  src={serviceObj.image}
                  alt={booking.service}
                  style={{ width: 64, height: 64, borderRadius: 8, flexShrink: 0 }}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <span
                    style={{
                      display: 'inline-block',
                      fontSize: 10.5,
                      fontWeight: 700,
                      backgroundColor: badge.bg,
                      color: badge.text,
                      padding: '3px 9px',
                      borderRadius: 9999,
                      marginBottom: 6,
                    }}
                  >
                    {booking.status}
                  </span>
                  <h3 style={{ fontSize: 15, fontWeight: 700, color: '#1C2237', marginBottom: 2 }}>
                    {booking.service}
                  </h3>
                  <p style={{ fontSize: 12.5, color: '#5C6378' }}>
                    {booking.date} · {booking.time}
                  </p>
                </div>
                <span
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 9999,
                    backgroundColor: '#FBB13C',
                    color: '#1C2237',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <ArrowRight size={15} />
                </span>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
