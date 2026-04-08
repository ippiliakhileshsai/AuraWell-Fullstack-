import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Brain, Sparkles, Users, Compass, Leaf,
  Calendar, TrendingUp, ChevronRight, Plus
} from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { useAuthStore } from '../store/authStore';
import { useUIStore } from '../store/uiStore';
import { moodApi } from '../api/moodApi';
import { therapyApi } from '../api/therapyApi';
import '../styles/global.css';
import './Dashboard.css';

const QUICK_ACTIONS = [
  { id: 'mental-health', label: 'Mental Health',   icon: Brain,    color: 'navy',     path: '/feature/mental-health' },
  { id: 'therapy',       label: 'Book Therapy',    icon: Calendar, color: 'sage',     path: '/feature/therapy' },
  { id: 'groups',        label: 'Support Groups',  icon: Users,    color: 'gold',     path: '/feature/support-groups' },
  { id: 'character',     label: 'Decode Self',     icon: Compass,  color: 'lavender', path: '/feature/character' },
  { id: 'healing',       label: 'Self-Healing',    icon: Leaf,     color: 'sage-light', path: '/feature/self-healing' },
];

const MOODS = [
  { score: 1, emoji: '😔', label: 'Very Low' },
  { score: 2, emoji: '😟', label: 'Low' },
  { score: 3, emoji: '😕', label: 'Down' },
  { score: 4, emoji: '😐', label: 'Neutral-' },
  { score: 5, emoji: '😐', label: 'Neutral' },
  { score: 6, emoji: '🙂', label: 'Okay' },
  { score: 7, emoji: '😊', label: 'Good' },
  { score: 8, emoji: '😄', label: 'Great' },
  { score: 9, emoji: '😁', label: 'Excellent' },
  { score: 10, emoji: '🤩', label: 'Amazing' },
];

export default function Dashboard() {
  const { user } = useAuthStore();
  const { showToast } = useUIStore();
  const navigate = useNavigate();
  const [moodHistory, setMoodHistory] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [selectedMood, setSelectedMood] = useState(null);
  const [moodLogged, setMoodLogged] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const [mh, bk] = await Promise.all([moodApi.getMoodHistory(), therapyApi.getMyBookings()]);
        setMoodHistory(mh.data);
        setBookings(bk.data);
      } catch { /* silent */ }
    })();
  }, []);

  const handleMoodLog = async () => {
    if (!selectedMood) return;
    try {
      await moodApi.logMood(selectedMood);
      setMoodLogged(true);
      showToast('Mood logged! Your AI analysis will be ready shortly.', 'success');
    } catch {
      showToast('Failed to log mood. Please try again.', 'error');
    }
  };

  const avg = moodHistory.length
    ? (moodHistory.reduce((s, m) => s + m.score, 0) / moodHistory.length).toFixed(1)
    : '–';

  const getGreeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="dashboard-page">
      <Navbar forceSolid forceLight />

      <main className="dashboard-main">
        {/* ── Header ── */}
        <section className="dash-header">
          <div className="container">
            <div className="dash-greeting">
              <h1 className="dash-greeting-text">
                {getGreeting()},{' '}
                <span className="dash-name">{user?.name?.split(' ')[0] || 'there'}</span>
              </h1>
              <p className="dash-greeting-sub">Here's your wellness overview for today.</p>
            </div>
          </div>
        </section>

        <div className="dashboard-grid container">

          {/* ── Mood Tracker ── */}
          <section className="dash-card mood-card" aria-label="Daily mood tracker">
            <div className="dash-card-header">
              <div>
                <h2 className="dash-card-title">How are you feeling today?</h2>
                <p className="dash-card-sub">Track your mood to get personalised insights</p>
              </div>
              <div className="mood-avg">
                <TrendingUp size={16} />
                <span>30-day avg: <strong>{avg}</strong></span>
              </div>
            </div>

            {!moodLogged ? (
              <>
                <div className="mood-picker">
                  {MOODS.map((m) => (
                    <button
                      key={m.score}
                      className={`mood-btn ${selectedMood === m.score ? 'selected' : ''}`}
                      onClick={() => setSelectedMood(m.score)}
                      aria-label={`Mood score ${m.score}: ${m.label}`}
                      id={`mood-btn-${m.score}`}
                    >
                      <span className="mood-emoji">{m.emoji}</span>
                      <span className="mood-score">{m.score}</span>
                    </button>
                  ))}
                </div>
                <button
                  className={`mood-log-btn ${selectedMood ? 'active' : ''}`}
                  onClick={handleMoodLog}
                  disabled={!selectedMood}
                  id="mood-log-btn"
                >
                  Log Today's Mood
                </button>
              </>
            ) : (
              <div className="mood-logged">
                <span className="mood-logged-emoji">
                  {MOODS.find((m) => m.score === selectedMood)?.emoji}
                </span>
                <div>
                  <p className="mood-logged-title">Mood logged!</p>
                  <p className="mood-logged-sub">Analysing your patterns with AI…</p>
                </div>
              </div>
            )}

            {/* ── Mini chart ── */}
            {moodHistory.length > 0 && (
              <div className="mood-chart" aria-label="Mood history chart">
                {moodHistory.slice(-14).map((m, i) => (
                  <div key={i} className="mood-bar-wrap" title={`Score: ${m.score}`}>
                    <div
                      className="mood-bar"
                      style={{ height: `${(m.score / 10) * 100}%` }}
                    />
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* ── Quick Actions ── */}
          <section className="dash-card quick-actions-card" aria-label="Quick feature navigation">
            <h2 className="dash-card-title">Explore Features</h2>
            <p className="dash-card-sub">Jump to any area of your wellness journey</p>
            <div className="quick-actions">
              {QUICK_ACTIONS.map((a) => (
                <Link
                  key={a.id}
                  to={a.path}
                  className={`quick-action qa-${a.color}`}
                  id={`qa-${a.id}`}
                  aria-label={`Navigate to ${a.label}`}
                >
                  <div className="qa-icon">
                    <a.icon size={20} strokeWidth={1.5} />
                  </div>
                  <span className="qa-label">{a.label}</span>
                  <ChevronRight size={14} className="qa-arrow" />
                </Link>
              ))}
            </div>
          </section>

          {/* ── Upcoming Sessions ── */}
          <section className="dash-card sessions-card" aria-label="Upcoming therapy sessions">
            <div className="dash-card-header">
              <div>
                <h2 className="dash-card-title">Upcoming Sessions</h2>
                <p className="dash-card-sub">Your scheduled therapy appointments</p>
              </div>
              <Link to="/feature/therapy" className="dash-see-all" id="dash-see-sessions">
                See all
              </Link>
            </div>

            {bookings.length > 0 ? (
              bookings.map((b) => (
                <div key={b.id} className="session-item">
                  <div className="session-avatar">DR</div>
                  <div className="session-info">
                    <p className="session-name">{b.therapist?.name}</p>
                    <p className="session-time">
                      {new Date(b.slot_datetime).toLocaleDateString('en-US', {
                        weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
                      })}
                    </p>
                  </div>
                  <a
                    href={b.meet_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="session-join-btn"
                    id={`session-join-${b.id}`}
                  >
                    Join
                  </a>
                </div>
              ))
            ) : (
              <div className="sessions-empty">
                <Calendar size={32} strokeWidth={1} />
                <p>No upcoming sessions</p>
                <Link to="/feature/therapy" className="sessions-book-btn" id="dash-book-session">
                  Book a Session
                </Link>
              </div>
            )}
          </section>

          {/* ── Wellness Tips ── */}
          <section className="dash-card tips-card" aria-label="Daily wellness tips">
            <h2 className="dash-card-title">Today's Wellness Tip</h2>
            <div className="tip-content">
              <div className="tip-icon">🌿</div>
              <blockquote className="tip-quote">
                "Take 5 deep breaths right now. Inhale for 4 seconds, hold for 4, exhale for 6.
                This activates your parasympathetic nervous system and reduces cortisol."
              </blockquote>
              <div className="tip-source">Clinical Psychology · Evidence-Based</div>
            </div>
            <Link to="/feature/self-healing" className="tip-explore" id="dash-tip-explore">
              Explore Self-Healing →
            </Link>
          </section>

        </div>
      </main>

      <Footer />
    </div>
  );
}
