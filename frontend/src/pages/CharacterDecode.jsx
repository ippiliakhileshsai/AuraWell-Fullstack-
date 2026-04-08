import { useState } from 'react';
import { ChevronRight, Award } from 'lucide-react';
import FeaturePage from './FeaturePage';
import './CharacterDecode.css';

const QUIZ_QUESTIONS = [
  { id: 1, question: 'When facing a problem, you typically...', options: ['Analyse all angles first', 'Trust your gut feeling', 'Seek advice from others', 'Take immediate action'] },
  { id: 2, question: 'In social situations, you tend to...', options: ['Feel energised by the crowd', 'Prefer one-on-one conversations', 'Enjoy small, intimate groups', 'Need alone time to recharge'] },
  { id: 3, question: 'Your approach to emotions is...', options: ['Logical and analytical', 'Deeply empathetic', 'Controlled and measured', 'Expressive and open'] },
  { id: 4, question: 'Under stress, you usually...', options: ['Make detailed plans', 'Reach out to support network', 'Retreat and process alone', 'Dive into productive work'] },
  { id: 5, question: 'You feel most fulfilled when...', options: ['Achieving a measurable goal', 'Making a positive impact', 'Creating something meaningful', 'Learning something new'] },
];

const PROFILES = [
  { type: 'The Thoughtful Strategist', emoji: '🧠', traits: ['Analytical', 'Methodical', 'Independent'], color: '#0D2C54' },
  { type: 'The Empathetic Connector', emoji: '💙', traits: ['Compassionate', 'Intuitive', 'People-centred'], color: '#4A6B5C' },
  { type: 'The Creative Explorer', emoji: '🌟', traits: ['Imaginative', 'Curious', 'Adaptable'], color: '#6B5B95' },
  { type: 'The Resilient Leader', emoji: '🔥', traits: ['Decisive', 'Confident', 'Action-oriented'], color: '#A67C52' },
];

function QuizSection() {
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [currentQ, setCurrentQ] = useState(0);

  const handleAnswer = (qId, optIdx) => {
    const newAnswers = { ...answers, [qId]: optIdx };
    setAnswers(newAnswers);
    if (currentQ < QUIZ_QUESTIONS.length - 1) {
      setTimeout(() => setCurrentQ(currentQ + 1), 300);
    } else {
      // Calculate result
      const dominant = Object.values(newAnswers).reduce((acc, v) => { acc[v] = (acc[v] || 0) + 1; return acc; }, {});
      const profileIdx = parseInt(Object.entries(dominant).sort((a, b) => b[1] - a[1])[0][0]) % PROFILES.length;
      setTimeout(() => setResult(PROFILES[profileIdx]), 400);
    }
  };

  const reset = () => { setAnswers({}); setResult(null); setCurrentQ(0); };

  const progress = (Object.keys(answers).length / QUIZ_QUESTIONS.length) * 100;

  if (result) {
    return (
      <div className="quiz-result animate-on-scroll">
        <div className="result-emoji">{result.emoji}</div>
        <h2 className="result-type">{result.type}</h2>
        <p className="result-desc">Based on your responses, here are your core personality traits:</p>
        <div className="result-traits">
          {result.traits.map((t) => (
            <span key={t} className="result-trait">{t}</span>
          ))}
        </div>
        <div className="result-insight">
          <Award size={20} />
          <p>Your AI-powered full character analysis is being generated. Check your dashboard in a few moments for a detailed report on your mental wellness patterns, strengths, and personalised recommendations.</p>
        </div>
        <button className="quiz-reset-btn" onClick={reset} id="quiz-reset">Take Quiz Again</button>
      </div>
    );
  }

  const q = QUIZ_QUESTIONS[currentQ];

  return (
    <div className="quiz-container">
      <div className="quiz-progress-bar" style={{ width: `${progress}%` }} />
      <div className="quiz-step">{currentQ + 1} / {QUIZ_QUESTIONS.length}</div>
      <h2 className="quiz-question">{q.question}</h2>
      <div className="quiz-options">
        {q.options.map((opt, idx) => (
          <button
            key={idx}
            className={`quiz-option ${answers[q.id] === idx ? 'selected' : ''}`}
            onClick={() => handleAnswer(q.id, idx)}
            id={`quiz-option-${q.id}-${idx}`}
          >
            {opt}
            <ChevronRight size={16} className="option-arrow" />
          </button>
        ))}
      </div>
    </div>
  );
}

export default function CharacterDecode() {
  return (
    <FeaturePage
      featureId="character"
      title="Decode Your Character"
      label="Discover"
      description="Uncover your mental wellbeing patterns, personality insights, and unique psychological strengths"
      heroColor="#6B5B95"
      heroImage="/images/character.png"
      greeting="Dr. Emma Liang"
      greetingSubtitle="Personality & Identity Psychologist · Author"
      greetingText="Self-knowledge is the foundation of mental wellness. This assessment combines validated psychology frameworks with AI analysis to reveal your unique character profile — your strengths, growth areas, and the mental health practices that will work best for you specifically."
    >
      <section className="character-quiz-section section-md" aria-label="Personality quiz">
        <div className="container">
          <div className="quiz-header animate-on-scroll">
            <div className="text-label-caps">Character Assessment</div>
            <h2 className="quiz-main-title">Decode Your Mental Wellness Profile</h2>
            <p className="quiz-main-sub">5 questions · 3 minutes · AI-powered insights</p>
          </div>
          <QuizSection />
        </div>
      </section>
    </FeaturePage>
  );
}
