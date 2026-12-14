import { useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import ScreenHeader from '../components/ScreenHeader';

export default function ContactScreen({ initialTopic = '', userEmail = '', onBack, onSubmitted }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState(userEmail);
  const [organization, setOrganization] = useState('');
  const [topic, setTopic] = useState(initialTopic || 'Executive Search');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
    if (onSubmitted) {
      onSubmitted({ name, email, organization, topic, message });
    }
  };

  if (submitted) {
    return (
      <div className="screen-scroll fade-in">
        <ScreenHeader title="Confirmation" onBack={onBack} />
        <div style={{ padding: '40px 24px', textAlign: 'center' }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 9999,
              backgroundColor: 'rgba(251, 177, 60, 0.25)',
              color: '#1C2237',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 18px',
            }}
          >
            <CheckCircle2 size={32} />
          </div>
          <h2 className="font-serif" style={{ fontSize: 24, fontWeight: 700, color: '#1C2237', marginBottom: 10 }}>
            Enquiry Received
          </h2>
          <p style={{ fontSize: 14.5, color: '#5C6378', lineHeight: 1.55, marginBottom: 28 }}>
            Thank you, {name}. A senior partner from our Houston office will reach out confidentially regarding {topic}.
          </p>
          <button onClick={onBack} className="btn-primary" style={{ width: '100%' }}>
            Return to app
          </button>
        </div>
      </div>
    );
  }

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

  return (
    <div className="screen-scroll fade-in">
      <ScreenHeader title="Confidential Contact" onBack={onBack} />

      <form onSubmit={handleSubmit} style={{ padding: '4px 20px 28px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        {/* Direct Call, Email & Map Links */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
          <a
            href="tel:+17134893500"
            className="card"
            style={{
              padding: '10px 8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 5,
              textDecoration: 'none',
              color: '#1C2237',
              fontSize: 12,
              fontWeight: 600,
            }}
          >
            <Phone size={13} color="#FBB13C" />
            <span>Call</span>
          </a>
          <a
            href="mailto:info@allenaustin.com"
            className="card"
            style={{
              padding: '10px 8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 5,
              textDecoration: 'none',
              color: '#1C2237',
              fontSize: 12,
              fontWeight: 600,
            }}
          >
            <Mail size={13} color="#FBB13C" />
            <span>Email</span>
          </a>
          <a
            href="https://maps.google.com/?q=Houston,TX"
            target="_blank"
            rel="noreferrer"
            className="card"
            style={{
              padding: '10px 8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 5,
              textDecoration: 'none',
              color: '#1C2237',
              fontSize: 12,
              fontWeight: 600,
            }}
          >
            <MapPin size={13} color="#FBB13C" />
            <span>Houston</span>
          </a>
        </div>

        <p style={{ fontSize: 13.5, color: '#5C6378', lineHeight: 1.5 }}>
          Connect directly with Allen Austin’s Houston advisory team.
        </p>

        <div>
          <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#1C2237', marginBottom: 6 }}>
            Full Name *
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            style={inputStyle}
          />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#1C2237', marginBottom: 6 }}>
            Work Email *
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            style={inputStyle}
          />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#1C2237', marginBottom: 6 }}>
            Organization
          </label>
          <input
            type="text"
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder="Company or Board"
            style={inputStyle}
          />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#1C2237', marginBottom: 6 }}>
            Topic
          </label>
          <select value={topic} onChange={(e) => setTopic(e.target.value)} style={inputStyle}>
            <option value="Executive Search">Executive Search</option>
            <option value="Leadership Assessment">Leadership Assessment</option>
            <option value="Executive Coaching">Executive Coaching</option>
            <option value="Culture & Performance">Culture &amp; Performance</option>
            <option value="CEO & Board Advisory">CEO &amp; Board Advisory</option>
            <option value="General Enquiry">General Enquiry</option>
          </select>
        </div>

        <div>
          <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#1C2237', marginBottom: 6 }}>
            Message
          </label>
          <textarea
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Briefly share your leadership or board priorities..."
            style={{ ...inputStyle, resize: 'none' }}
          />
        </div>

        <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: 4 }}>
          <Send size={16} />
          <span>Send Confidential Enquiry</span>
        </button>
      </form>
    </div>
  );
}
