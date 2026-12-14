import { useState } from 'react';
import { Calendar, CheckCircle2, ChevronLeft, ChevronRight, Clock, X } from 'lucide-react';
import { SERVICES } from '../data/allenAustinData';
import { BOOKING_CONFIG } from '../config/bookingConfig';
import { createBooking } from '../services/bookingService';
import ScreenHeader from '../components/ScreenHeader';

export default function BookConsultationScreen({
  initialService = '',
  userEmail = '',
  onBack,
  onViewBookings,
  onBackHome,
}) {
  const showPayment = BOOKING_CONFIG.ENABLE_PAYMENT_STEP;
  const totalSteps = showPayment ? 4 : 3;

  const [step, setStep] = useState(1);
  const [service, setService] = useState(initialService || SERVICES[0].title);
  const today = new Date();
  const upcomingDays = Array.from({ length: 30 }).map((_, idx) => {
    const d = new Date(today);
    d.setDate(today.getDate() + idx);
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    return {
      iso,
      weekday: idx === 0 ? 'Today' : d.toLocaleString('en-US', { weekday: 'short' }),
      day: d.getDate(),
      month: d.toLocaleString('en-US', { month: 'short' }),
    };
  });
  const [date, setDate] = useState(upcomingDays[0].iso);
  const [showDateModal, setShowDateModal] = useState(false);
  const [modalYear, setModalYear] = useState(today.getFullYear());
  const [modalMonth, setModalMonth] = useState(today.getMonth());
  const [time, setTime] = useState(BOOKING_CONFIG.TIME_SLOTS[0]);
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState(userEmail || '');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  const inputStyle = {
    width: '100%',
    padding: '12px 14px',
    borderRadius: 14,
    border: '1px solid var(--border-subtle)',
    backgroundColor: '#FFFFFF',
    fontSize: 14,
    color: '#1C2237',
    outline: 'none',
    fontFamily: 'var(--font-sans)',
  };

  const handleStep1Next = () => {
    if (!service || !date || !time) {
      setError('Please select a service, date, and time slot.');
      return;
    }
    setError('');
    setStep(2);
  };

  const handleStep2Next = () => {
    if (!name.trim() || !company.trim() || !email.trim() || !phone.trim()) {
      setError('Please complete all required fields.');
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError('Please enter a valid work email.');
      return;
    }
    setError('');
    if (showPayment) {
      setStep(3);
    } else {
      const booking = createBooking({
        service,
        date,
        time,
        timeZone: BOOKING_CONFIG.TIME_ZONE,
        name: name.trim(),
        company: company.trim(),
        email: email.trim(),
        phone: phone.trim(),
        note: note.trim(),
      });
      setConfirmedBooking(booking);
      setStep(totalSteps);
    }
  };

  const handlePayTest = () => {
    const booking = createBooking({
      service,
      date,
      time,
      timeZone: BOOKING_CONFIG.TIME_ZONE,
      name: name.trim(),
      company: company.trim(),
      email: email.trim(),
      phone: phone.trim(),
      note: note.trim(),
    });
    setConfirmedBooking(booking);
    setStep(4);
  };

  // Confirmation Screen (Step 4, or Step 3 when payment is off)
  if (step === totalSteps && confirmedBooking) {
    return (
      <div className="screen-scroll fade-in">
        <div style={{ padding: '48px 24px 32px', textAlign: 'center' }}>
          <div
            style={{
              width: 68,
              height: 68,
              borderRadius: 9999,
              backgroundColor: 'rgba(251, 177, 60, 0.25)',
              color: '#1C2237',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 18px',
            }}
          >
            <CheckCircle2 size={34} />
          </div>

          <h1 className="font-serif" style={{ fontSize: 26, fontWeight: 700, color: '#1C2237', marginBottom: 16 }}>
            Request sent
          </h1>

          <div className="card" style={{ padding: 18, textAlign: 'left', marginBottom: 16 }}>
            <p style={{ fontSize: 12, color: '#8A90A2', marginBottom: 4 }}>Service</p>
            <p style={{ fontSize: 15, fontWeight: 600, color: '#1C2237', marginBottom: 12 }}>
              {confirmedBooking.service}
            </p>

            <p style={{ fontSize: 12, color: '#8A90A2', marginBottom: 4 }}>Date &amp; Time</p>
            <p style={{ fontSize: 14.5, fontWeight: 600, color: '#1C2237', marginBottom: 12 }}>
              {confirmedBooking.date} · {confirmedBooking.time}
            </p>

            <p style={{ fontSize: 12, color: '#8A90A2', marginBottom: 4 }}>Booking ID</p>
            <p style={{ fontSize: 14.5, fontWeight: 700, color: '#1C2237' }}>
              {confirmedBooking.id}
            </p>
          </div>

          <p style={{ fontSize: 13.5, color: '#5C6378', marginBottom: 24 }}>
            We will confirm your time by email
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <button onClick={onViewBookings} className="btn-primary" style={{ width: '100%' }}>
              View My Bookings
            </button>
            <button
              onClick={onBackHome}
              style={{
                width: '100%',
                padding: '14px 24px',
                borderRadius: 9999,
                border: '1px solid var(--border-subtle)',
                backgroundColor: '#FFFFFF',
                color: '#1C2237',
                fontSize: 14.5,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="screen-scroll fade-in">
      <ScreenHeader
        title="Book a Consultation"
        onBack={() => (step > 1 ? setStep(step - 1) : onBack())}
      />

      <div style={{ padding: '12px 20px 28px' }}>
        {/* Progress Indicator */}
        <div style={{ marginBottom: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: '#1C2237' }}>
              Step {step} of {totalSteps}
            </span>
            <span style={{ fontSize: 12, color: '#8A90A2' }}>
              {step === 1 ? 'Date & Time' : step === 2 ? 'Your Details' : 'Review & Payment'}
            </span>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            {Array.from({ length: totalSteps }).map((_, idx) => (
              <div
                key={idx}
                style={{
                  flex: 1,
                  height: 4,
                  borderRadius: 9999,
                  backgroundColor: idx < step ? '#FBB13C' : 'rgba(28,34,55,0.1)',
                }}
              />
            ))}
          </div>
        </div>

        {error && (
          <div
            style={{
              backgroundColor: 'rgba(220, 38, 38, 0.08)',
              color: '#B91C1C',
              fontSize: 13,
              padding: '10px 14px',
              borderRadius: 12,
              marginBottom: 14,
            }}
          >
            {error}
          </div>
        )}

        {/* Step 1: Service, Date & Time Slot */}
        {step === 1 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#1C2237', marginBottom: 6 }}>
                Service
              </label>
              <select value={service} onChange={(e) => setService(e.target.value)} style={inputStyle}>
                {SERVICES.map((s) => (
                  <option key={s.id} value={s.title}>
                    {s.title}
                  </option>
                ))}
              </select>
            </div>

            {/* Modern Horizontal Swipeable Date Strip */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <label style={{ fontSize: 12, fontWeight: 600, color: '#1C2237' }}>
                  Select Date
                </label>
                <button
                  type="button"
                  onClick={() => setShowDateModal(true)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                    border: '1px solid var(--border-subtle)',
                    backgroundColor: '#FFFFFF',
                    borderRadius: 9999,
                    padding: '4px 10px',
                    fontSize: 11.5,
                    fontWeight: 600,
                    color: '#1C2237',
                    cursor: 'pointer',
                  }}
                >
                  <Calendar size={12} color="#FBB13C" />
                  <span>More dates</span>
                </button>
              </div>

              <div
                className="no-scrollbar"
                style={{
                  display: 'flex',
                  gap: 8,
                  overflowX: 'auto',
                  paddingBottom: 4,
                }}
              >
                {upcomingDays.map((d) => {
                  const active = date === d.iso;
                  return (
                    <button
                      key={d.iso}
                      type="button"
                      onClick={() => setDate(d.iso)}
                      style={{
                        minWidth: 62,
                        padding: '12px 8px',
                        borderRadius: 16,
                        border: active ? 'none' : '1px solid var(--border-subtle)',
                        backgroundColor: active ? '#1C2237' : '#FFFFFF',
                        color: active ? '#FFFFFF' : '#1C2237',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 3,
                        cursor: 'pointer',
                        flexShrink: 0,
                        boxShadow: active ? '0 6px 16px rgba(28,34,55,0.18)' : 'none',
                      }}
                    >
                      <span style={{ fontSize: 10.5, fontWeight: 600, opacity: active ? 0.85 : 0.6 }}>
                        {d.weekday}
                      </span>
                      <span style={{ fontSize: 18, fontWeight: 700, color: active ? '#FBB13C' : '#1C2237' }}>
                        {d.day}
                      </span>
                      <span style={{ fontSize: 10.5, fontWeight: 500, opacity: active ? 0.85 : 0.6 }}>
                        {d.month}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <label style={{ fontSize: 12, fontWeight: 600, color: '#1C2237' }}>
                  Time Slot ({BOOKING_CONFIG.CALL_DURATION})
                </label>
                <span style={{ fontSize: 11.5, color: '#5C6378', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <Clock size={12} color="#FBB13C" />
                  {BOOKING_CONFIG.TIME_ZONE}
                </span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
                {BOOKING_CONFIG.TIME_SLOTS.map((slot) => {
                  const active = time === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTime(slot)}
                      style={{
                        padding: '10px 6px',
                        borderRadius: 12,
                        border: active ? 'none' : '1px solid var(--border-subtle)',
                        backgroundColor: active ? '#1C2237' : '#FFFFFF',
                        color: active ? '#FFFFFF' : '#1C2237',
                        fontSize: 12.5,
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                backgroundColor: 'rgba(251, 177, 60, 0.14)',
                borderRadius: 12,
                padding: '10px 14px',
                fontSize: 12.5,
                color: '#1C2237',
                fontWeight: 600,
              }}
            >
              <span>Selected</span>
              <span>{date} · {time}</span>
            </div>

            <button onClick={handleStep1Next} className="btn-primary" style={{ width: '100%' }}>
              Continue
            </button>
          </div>
        )}

        {/* Step 2: Contact Details */}
        {step === 2 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#1C2237', marginBottom: 5 }}>
                Full Name *
              </label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" style={inputStyle} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#1C2237', marginBottom: 5 }}>
                Company *
              </label>
              <input type="text" value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Organization name" style={inputStyle} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#1C2237', marginBottom: 5 }}>
                Work Email *
              </label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@company.com" style={inputStyle} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#1C2237', marginBottom: 5 }}>
                Phone *
              </label>
              <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+1 (713) 555-0100" style={inputStyle} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#1C2237', marginBottom: 5 }}>
                Short Note
              </label>
              <textarea
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Optional context for your consultation..."
                style={{ ...inputStyle, resize: 'none' }}
              />
            </div>

            <button onClick={handleStep2Next} className="btn-primary" style={{ width: '100%', marginTop: 6 }}>
              {showPayment ? 'Review & Payment' : 'Submit Request'}
            </button>
          </div>
        )}

        {/* Step 3: Review & Demo Payment */}
        {step === 3 && showPayment && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="card" style={{ padding: 16 }}>
              <p style={{ fontSize: 11.5, fontWeight: 700, color: '#8A90A2', textTransform: 'uppercase', marginBottom: 10 }}>
                Consultation Summary
              </p>
              <p style={{ fontSize: 15, fontWeight: 700, color: '#1C2237', marginBottom: 4 }}>{service}</p>
              <p style={{ fontSize: 13.5, color: '#5C6378', marginBottom: 8 }}>
                <Calendar size={13} style={{ display: 'inline', marginRight: 5 }} />
                {date} · {time} ({BOOKING_CONFIG.TIME_ZONE})
              </p>
              <p style={{ fontSize: 13, color: '#5C6378' }}>
                {name} · {company}
              </p>
            </div>

            <div className="card" style={{ padding: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <span style={{ fontSize: 14, fontWeight: 600, color: '#1C2237' }}>Sample fee</span>
                <span style={{ fontSize: 18, fontWeight: 700, color: '#1C2237' }}>{BOOKING_CONFIG.SAMPLE_FEE}</span>
              </div>
              <p style={{ fontSize: 12.5, color: '#5C6378', backgroundColor: '#FAF8F1', padding: '8px 12px', borderRadius: 10 }}>
                Test payment, you will not be charged
              </p>
            </div>

            <button onClick={handlePayTest} className="btn-gold" style={{ width: '100%' }}>
              Pay (Test)
            </button>
          </div>
        )}
      </div>
      {/* In-app Calendar Modal (stays inside app shell) */}
      {showDateModal && (
        <div
          onClick={() => setShowDateModal(false)}
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: 'rgba(16, 20, 32, 0.55)',
            backdropFilter: 'blur(4px)',
            zIndex: 60,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="card fade-in"
            style={{ width: '100%', padding: 16, borderRadius: 18 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
              <button
                type="button"
                disabled={modalYear === today.getFullYear() && modalMonth === today.getMonth()}
                onClick={() => {
                  if (modalMonth === 0) {
                    setModalYear(modalYear - 1);
                    setModalMonth(11);
                  } else {
                    setModalMonth(modalMonth - 1);
                  }
                }}
                style={{
                  width: 30,
                  height: 30,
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
                <ChevronLeft size={16} />
              </button>
              <span style={{ fontSize: 14, fontWeight: 700, color: '#1C2237' }}>
                {new Date(modalYear, modalMonth, 1).toLocaleString('en-US', { month: 'long', year: 'numeric' })}
              </span>
              <div style={{ display: 'flex', gap: 6 }}>
                <button
                  type="button"
                  onClick={() => {
                    if (modalMonth === 11) {
                      setModalYear(modalYear + 1);
                      setModalMonth(0);
                    } else {
                      setModalMonth(modalMonth + 1);
                    }
                  }}
                  style={{
                    width: 30,
                    height: 30,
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
                  <ChevronRight size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => setShowDateModal(false)}
                  aria-label="Close calendar"
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 9999,
                    border: 'none',
                    backgroundColor: '#F4F4F6',
                    color: '#1C2237',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                  }}
                >
                  <X size={15} />
                </button>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4, textAlign: 'center', marginBottom: 6 }}>
              {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((d) => (
                <span key={d} style={{ fontSize: 11, fontWeight: 600, color: '#8A90A2' }}>{d}</span>
              ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4, textAlign: 'center' }}>
              {Array.from({ length: (new Date(modalYear, modalMonth, 1).getDay() + 6) % 7 }).map((_, i) => (
                <span key={`e-${i}`} />
              ))}
              {Array.from({ length: new Date(modalYear, modalMonth + 1, 0).getDate() }).map((_, idx) => {
                const dayNum = idx + 1;
                const iso = `${modalYear}-${String(modalMonth + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
                const isPast = modalYear === today.getFullYear() && modalMonth === today.getMonth() && dayNum < today.getDate();
                const isSelected = iso === date;
                return (
                  <button
                    key={dayNum}
                    type="button"
                    disabled={isPast}
                    onClick={() => {
                      setDate(iso);
                      setShowDateModal(false);
                    }}
                    style={{
                      width: 34,
                      height: 34,
                      margin: '0 auto',
                      borderRadius: 9999,
                      border: 'none',
                      backgroundColor: isSelected ? '#1C2237' : 'transparent',
                      color: isSelected ? '#FBB13C' : isPast ? '#C8CCD6' : '#1C2237',
                      fontSize: 13,
                      fontWeight: isSelected ? 700 : 500,
                      cursor: isPast ? 'default' : 'pointer',
                    }}
                  >
                    {dayNum}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
