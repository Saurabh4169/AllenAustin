import { useState } from 'react';
import ScreenHeader from '../components/ScreenHeader';

export default function HelpSupportScreen({ onBack }) {
  const [queries, setQueries] = useState([
    { id: 'Q-1042', subject: 'Executive Search timeline inquiry', status: 'In Review', date: 'Today' },
  ]);
  const [subject, setSubject] = useState('');
  const [details, setDetails] = useState('');

  const handleRaiseQuery = (e) => {
    e.preventDefault();
    if (!subject.trim()) return;
    setQueries((prev) => [
      { id: `Q-${Math.floor(1000 + Math.random() * 9000)}`, subject: subject.trim(), status: 'Submitted', date: 'Today' },
      ...prev,
    ]);
    setSubject('');
    setDetails('');
  };

  return (
    <div className="screen-scroll fade-in">
      <ScreenHeader title="Help & Support" onBack={onBack} />

      <div style={{ padding: '16px 20px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>
        <form onSubmit={handleRaiseQuery} className="card" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <p style={{ fontSize: 13.5, fontWeight: 700, color: '#1C2237' }}>Raise a New Query</p>
          <input
            type="text"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Subject"
            style={{
              width: '100%',
              padding: '10px 12px',
              borderRadius: 10,
              border: '1px solid var(--border-subtle)',
              fontSize: 13.5,
              outline: 'none',
            }}
          />
          <textarea
            rows={3}
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder="Describe your question..."
            style={{
              width: '100%',
              padding: '10px 12px',
              borderRadius: 10,
              border: '1px solid var(--border-subtle)',
              fontSize: 13.5,
              outline: 'none',
              resize: 'none',
            }}
          />
          <button type="submit" className="btn-primary" style={{ width: '100%', padding: '11px 16px', fontSize: 13.5 }}>
            Submit Query
          </button>
        </form>

        <div>
          <p style={{ fontSize: 12, fontWeight: 700, color: '#8A90A2', textTransform: 'uppercase', marginBottom: 10 }}>
            Track Queries
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {queries.map((q) => (
              <div key={q.id} className="card" style={{ padding: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <p style={{ fontSize: 13.5, fontWeight: 600, color: '#1C2237', marginBottom: 2 }}>{q.subject}</p>
                  <p style={{ fontSize: 11.5, color: '#8A90A2' }}>{q.id} · {q.date}</p>
                </div>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    backgroundColor: 'rgba(251, 177, 60, 0.22)',
                    color: '#1C2237',
                    padding: '4px 10px',
                    borderRadius: 9999,
                  }}
                >
                  {q.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
