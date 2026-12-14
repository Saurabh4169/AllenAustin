import { useState } from 'react';
import { Calendar, CheckCircle2, Clock } from 'lucide-react';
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
  const [date, setDate] = useState('');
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

            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#1C2237', marginBottom: 6 }}>
                Date *
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type="date"
                  value={date}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setDate(e.target.value)}
                  style={inputStyle}
                />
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
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                {BOOKING_CONFIG.TIME_SLOTS.map((slot) => {
                  const active = time === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTime(slot)}
                      style={{
                        padding: '11px 12px',
                        borderRadius: 12,
                        border: active ? 'none' : '1px solid var(--border-subtle)',
                        backgroundColor: active ? '#1C2237' : '#FFFFFF',
                        color: active ? '#FFFFFF' : '#1C2237',
                        fontSize: 13.5,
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

            <button onClick={handleStep1Next} className="btn-primary" style={{ width: '100%', marginTop: 8 }}>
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
    </div>
  );
}
