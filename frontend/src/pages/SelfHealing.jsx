import { useState, useEffect, useRef } from 'react';
import { Wind, BookOpen, Moon, Smile, Timer } from 'lucide-react';
import FeaturePage from './FeaturePage';
import './SelfHealing.css';

const BREATHING_PHASES = [
  { label: 'Inhale', duration: 4, color: '#4A6B5C' },
  { label: 'Hold', duration: 4, color: '#7A9B8A' },
  { label: 'Exhale', duration: 6, color: '#5F8170' },
];

function BreathingExercise() {
  const [active, setActive] = useState(false);
  const [phase, setPhase] = useState(0);
  const [count, setCount] = useState(0);
  const [cycles, setCycles] = useState(0);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (!active) { clearInterval(intervalRef.current); return; }
    intervalRef.current = setInterval(() => {
      setCount((c) => {
        if (c + 1 >= BREATHING_PHASES[phase].duration) {
          setPhase((p) => {
            const next = (p + 1) % BREATHING_PHASES.length;
            if (next === 0) setCycles((cy) => cy + 1);
            return next;
          });
          return 0;
        }
        return c + 1;
      });
    }, 1000);
    return () => clearInterval(intervalRef.current);
  }, [active, phase]);

  const currentPhase = BREATHING_PHASES[phase];
  const progress = ((count + 1) / currentPhase.duration) * 100;

  return (
    <div className="breathing-widget">
      <div
        className={`breath-circle ${active ? 'animating' : ''}`}
        style={{
          '--breath-color': currentPhase.color,
          '--breath-scale': active && currentPhase.label === 'Inhale' ? '1.3' : '1',
        }}
      >
        <div className="breath-phase">{active ? currentPhase.label : 'Ready'}</div>
        <div className="breath-count">{active ? currentPhase.duration - count : '4—4—6'}</div>
        {active && (
          <div className="breath-progress">
            <svg viewBox="0 0 100 100" className="breath-svg">
              <circle cx="50" cy="50" r="46" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="4" />
              <circle cx="50" cy="50" r="46" fill="none" stroke="rgba(255,255,255,0.8)"
                strokeWidth="4" strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 46}`}
                strokeDashoffset={`${2 * Math.PI * 46 * (1 - progress / 100)}`}
                transform="rotate(-90 50 50)" />
            </svg>
          </div>
        )}
      </div>
      {cycles > 0 && <div className="breath-cycles">{cycles} cycle{cycles > 1 ? 's' : ''} completed ✓</div>}
      <button
        className={`breath-btn ${active ? 'stop' : ''}`}
        onClick={() => { setActive(!active); if (active) { setPhase(0); setCount(0); } }}
        id="breathing-toggle-btn"
      >
        {active ? 'Stop' : 'Begin Breathing Exercise'}
      </button>
    </div>
  );
}

function JournalingSection() {
  const [entry, setEntry] = useState('');
  const [saved, setSaved] = useState(false);
  const wordCount = entry.trim() ? entry.trim().split(/\s+/).length : 0;
  const prompts = [
    'What made you smile today, however small?',
    'What is one thing you\'re proud of this week?',
    'What emotion are you carrying right now, and why?',
    'If you could give your past self one piece of advice, what would it be?',
  ];
  const [promptIdx, setPromptIdx] = useState(0);

  const handleSave = () => {
    if (!entry.trim()) return;
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="journal-widget">
      <div className="journal-prompt">
        <BookOpen size={16} />
        <p>"{prompts[promptIdx]}"</p>
        <button className="prompt-refresh" onClick={() => setPromptIdx((i) => (i + 1) % prompts.length)}
          id="journal-next-prompt">New prompt</button>
      </div>
      <textarea
        className="journal-textarea"
        placeholder="Write freely. This space is yours alone…"
        value={entry}
        onChange={(e) => setEntry(e.target.value)}
        rows={7}
        id="journal-textarea"
        aria-label="Journal entry"
      />
      <div className="journal-footer">
        <span className="word-count">{wordCount} word{wordCount !== 1 ? 's' : ''}</span>
        <button
          className={`journal-save ${saved ? 'saved' : ''} ${entry.trim() ? 'enabled' : ''}`}
          onClick={handleSave}
          disabled={!entry.trim()}
          id="journal-save-btn"
        >
          {saved ? 'Saved ✓' : 'Save Entry'}
        </button>
      </div>
    </div>
  );
}

export default function SelfHealing() {
  return (
    <FeaturePage
      featureId="self-healing"
      title="Self-Healing Resources"
      label="Grow"
      description="Gentle practices for your mind and body — meditation, journaling, breathing, and mindfulness"
      heroColor="#5F8170"
      heroImage="/images/self-healing.png"
      greeting="Maya Woods"
      greetingSubtitle="Mindfulness Coach & Meditation Teacher"
      greetingText="Healing doesn't happen all at once — it happens in small, intentional moments. These practices are your daily tools: breathwork to calm your nervous system, journaling to process your thoughts, and meditation to reconnect with yourself. Start with just five minutes."
    >
      <section className="healing-tools-section section-md" aria-label="Self-healing tools">
        <div className="container">
          <div className="healing-grid">
            {/* Breathing */}
            <div className="healing-tool-card animate-on-scroll">
              <div className="healing-tool-header">
                <Wind size={24} />
                <div>
                  <h3 className="healing-tool-title">4-4-6 Breathing</h3>
                  <p className="healing-tool-sub">Activate your parasympathetic nervous system</p>
                </div>
              </div>
              <BreathingExercise />
            </div>

            {/* Journaling */}
            <div className="healing-tool-card animate-on-scroll animate-stagger-2">
              <div className="healing-tool-header">
                <BookOpen size={24} />
                <div>
                  <h3 className="healing-tool-title">Daily Journaling</h3>
                  <p className="healing-tool-sub">Process your thoughts and emotions freely</p>
                </div>
              </div>
              <JournalingSection />
            </div>
          </div>
        </div>
      </section>
    </FeaturePage>
  );
}
