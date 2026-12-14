import { useState } from 'react';
import { Calendar, Clock } from 'lucide-react';
import { BOOKING_CONFIG } from '../config/bookingConfig';
import { SERVICES } from '../data/allenAustinData';
import { cancelBooking, rescheduleBooking } from '../services/bookingService';
import LazyImage from '../components/LazyImage';
import ScreenHeader from '../components/ScreenHeader';

export default function BookingDetailScreen({ booking, onBack, onUpdated }) {
  const [isRescheduling, setIsRescheduling] = useState(false);
  const [newDate, setNewDate] = useState(booking?.date || '');
  const [newTime, setNewTime] = useState(booking?.time || BOOKING_CONFIG.TIME_SLOTS[0]);

  if (!booking) return null;

  const isCancelled = booking.status === 'Cancelled' || booking.status === 'Completed';
  const serviceObj = SERVICES.find((s) => s.title === booking.service) || SERVICES[0];

  const handleReschedule = () => {
    if (!newDate || !newTime) return;
    const updated = rescheduleBooking(booking.id, newDate, newTime);
    setIsRescheduling(false);
    if (onUpdated) onUpdated(updated);
  };

  const handleCancel = () => {
    const updated = cancelBooking(booking.id);
    if (onUpdated) onUpdated(updated);
    onBack();
  };

  return (
    <div className="screen-scroll fade-in">
      <ScreenHeader title="Booking Details" onBack={onBack} />

      <div style={{ padding: '14px 20px 28px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div className="card" style={{ padding: 14 }}>
          <div style={{ height: 140, borderRadius: 8, overflow: 'hidden', marginBottom: 12 }}>
            <LazyImage src={serviceObj.image} alt={booking.service} style={{ width: '100%', height: '100%' }} />
          </div>
          <span
            style={{
              display: 'inline-block',
              fontSize: 11,
              fontWeight: 700,
              backgroundColor: 'rgba(251, 177, 60, 0.25)',
              color: '#1C2237',
              padding: '4px 10px',
              borderRadius: 9999,
              marginBottom: 10,
            }}
          >
            {booking.status}
          </span>
          <h2 className="font-serif" style={{ fontSize: 21, fontWeight: 700, color: '#1C2237', marginBottom: 10 }}>
            {booking.service}
          </h2>
          <p style={{ fontSize: 13.5, color: '#5C6378', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
            <Calendar size={14} color="#FBB13C" />
            <span>{booking.date}</span>
          </p>
          <p style={{ fontSize: 13.5, color: '#5C6378', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
            <Clock size={14} color="#FBB13C" />
            <span>{booking.time} · {booking.timeZone || BOOKING_CONFIG.TIME_ZONE}</span>
          </p>
          <p style={{ fontSize: 12, color: '#8A90A2' }}>Booking ID: {booking.id}</p>
        </div>

        {isRescheduling && (
          <div className="card" style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <p style={{ fontSize: 13.5, fontWeight: 700, color: '#1C2237' }}>Select New Date &amp; Time</p>
            <input
              type="date"
              value={newDate}
              min={new Date().toISOString().split('T')[0]}
              onChange={(e) => setNewDate(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: 12,
                border: '1px solid var(--border-subtle)',
                fontSize: 14,
              }}
            />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              {BOOKING_CONFIG.TIME_SLOTS.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setNewTime(slot)}
                  style={{
                    padding: '9px 10px',
                    borderRadius: 10,
                    border: newTime === slot ? 'none' : '1px solid var(--border-subtle)',
                    backgroundColor: newTime === slot ? '#1C2237' : '#FFFFFF',
                    color: newTime === slot ? '#FFFFFF' : '#1C2237',
                    fontSize: 12.5,
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  {slot}
                </button>
              ))}
            </div>
            <button onClick={handleReschedule} className="btn-gold" style={{ width: '100%' }}>
              Confirm Reschedule
            </button>
          </div>
        )}

        {!isCancelled && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 4 }}>
            {!isRescheduling && (
              <button onClick={() => setIsRescheduling(true)} className="btn-primary" style={{ width: '100%' }}>
                Reschedule
              </button>
            )}
            <button
              onClick={handleCancel}
              style={{
                width: '100%',
                padding: '14px 20px',
                borderRadius: 9999,
                border: '1px solid rgba(220, 38, 38, 0.25)',
                backgroundColor: '#FFFFFF',
                color: '#B91C1C',
                fontSize: 14.5,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Cancel Booking
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
