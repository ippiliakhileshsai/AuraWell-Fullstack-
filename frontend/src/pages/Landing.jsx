import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, Brain, Sparkles, Star, FlaskConical, Crown } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import RollerCard from '../components/ui/RollerCard';
import PreferenceCard from '../components/ui/PreferenceCard';
import { usePreferenceStore } from '../store/preferenceStore';
import '../styles/global.css';
import './Landing.css';

// ── Feature Cards Data ──
const FEATURES = [
  {
    id: 'mental-health',
    title: 'Mental Health Issues',
    label: 'Understand',
    description: 'Discover more about depression, anxiety, stress, fears, strengths, and heartbreaks',
    image: '/images/mental-health.png',
    theme: 'navy',
    ctaText: 'Explore Resources',
  },
  {
    id: 'therapy',
    title: 'Virtual Therapy',
    label: 'Connect',
    description: 'Book confidential sessions with licensed mental health professionals',
    image: '/images/therapy.png',
    theme: 'sage',
    ctaText: 'Schedule Session',
  },
  {
    id: 'support-groups',
    title: 'Support Groups & Counseling',
    label: 'Belong',
    description: 'Join communities facing similar challenges and find peer support',
    image: '/images/support-groups.png',
    theme: 'gold',
    ctaText: 'Find Your Group',
  },
  {
    id: 'character',
    title: 'Decode Your Character',
    label: 'Discover',
    description: 'Understand your mental wellbeing patterns and personality insights',
    image: '/images/character.png',
    theme: 'lavender',
    ctaText: 'Take Assessment',
  },
  {
    id: 'self-healing',
    title: 'Self-Healing Resources',
    label: 'Grow',
    description: 'Access meditation, journaling, and mindfulness practices',
    image: '/images/self-healing.png',
    theme: 'sage-light',
    ctaText: 'Start Healing',
  },
];

// ── Preference Cards Data ──
const PREFERENCES = [
  { id: 'clinical',      title: 'Clinical Psychology',   description: 'Evidence-based approaches from psychologists and therapists', icon: Brain },
  { id: 'spiritual',     title: 'Spiritual & Mindfulness', description: 'Meditation, mindfulness, and spiritual healing practices',   icon: Sparkles },
  { id: 'inspirational', title: 'Inspirational Leaders', description: 'Motivational insights from successful personalities and coaches', icon: Star },
  { id: 'research',      title: 'Research & Science',    description: 'Data-driven insights from academic research and studies',       icon: FlaskConical },
  { id: 'leaders',       title: 'Famous Leaders',        description: 'Wisdom and experiences from world leaders and changemakers',   icon: Crown },
];

export default function Landing() {
  const navigate = useNavigate();
  const rollerRef = useRef(null);
  const dotsRef = useRef([]);
  const observerRef = useRef(null);
  const { selectedPreferences, togglePreference } = usePreferenceStore();

  // ── Intersection Observer for scroll animations ──
  useEffect(() => {
    const els = document.querySelectorAll('.animate-on-scroll');
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('visible');
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -80px 0px' }
    );
    els.forEach((el) => observerRef.current.observe(el));
    return () => observerRef.current?.disconnect();
  }, []);

  // ── Roller dot tracking ──
  useEffect(() => {
    const track = rollerRef.current;
    if (!track) return;

    const onScroll = () => {
      const cardW = track.scrollWidth / FEATURES.length;
      const idx = Math.round(track.scrollLeft / cardW);
      dotsRef.current.forEach((dot, i) => {
        if (!dot) return;
        dot.classList.toggle('active', i === idx);
      });
    };

    track.addEventListener('scroll', onScroll, { passive: true });
    return () => track.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToDot = (i) => {
    const track = rollerRef.current;
    if (!track) return;
    const cardW = track.scrollWidth / FEATURES.length;
    track.scrollTo({ left: cardW * i, behavior: 'smooth' });
  };

  const scrollToRoller = () => {
    document.getElementById('roller-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleContinue = () => {
    navigate('/auth');
  };

  return (
    <div className="landing-page">
      <Navbar />

      {/* ═════════════════════════════════════════
          1. HERO VIDEO SECTION
      ═════════════════════════════════════════ */}
      <section className="hero-section" aria-label="Welcome hero">
        {/* Aurora animated background */}
        <div className="hero-aurora" aria-hidden="true" />
        <div className="hero-overlay" aria-hidden="true" />

        {/* Skip button */}
        <button
          className="hero-skip"
          onClick={handleContinue}
          id="hero-skip-btn"
          aria-label="Skip to login"
        >
          Skip Intro
        </button>

        {/* Center content */}
        <div className="hero-content">
          <div className="hero-label animate-on-scroll animate-stagger-1">
            Student Mental Wellness
          </div>
          <h1 className="hero-title animate-on-scroll animate-stagger-2">
            Your journey to<br />wellbeing begins here
          </h1>
          <p className="hero-subtitle animate-on-scroll animate-stagger-3">
            Mental health support designed for students —<br />
            guided therapy, community, and self-discovery.
          </p>
          <div className="hero-actions animate-on-scroll animate-stagger-4">
            <button className="hero-cta-primary" onClick={handleContinue} id="hero-get-started">
              Get Started
            </button>
            <button className="hero-cta-ghost" onClick={scrollToRoller} id="hero-explore">
              Explore Features
            </button>
          </div>
        </div>

        {/* Scroll indicator */}
        <button
          className="hero-scroll-indicator"
          onClick={scrollToRoller}
          aria-label="Scroll to features"
          id="hero-scroll-btn"
        >
          <span className="scroll-ind-text">Discover More</span>
          <ChevronDown size={20} strokeWidth={1.5} />
        </button>
      </section>

      {/* ═════════════════════════════════════════
          2. ROLLER CARDS SECTION
      ═════════════════════════════════════════ */}
      <section className="roller-section" id="roller-section" aria-label="Features overview">
        <div className="roller-header container">
          <div className="animate-on-scroll">
            <div className="text-label-caps">Five Pillars of Wellness</div>
            <h2 className="roller-title">Your Journey to Wellness</h2>
            <p className="roller-subtitle">
              Explore personalized mental health support tailored to your needs
            </p>
          </div>
        </div>

        <div className="roller-track" ref={rollerRef} aria-label="Feature cards carousel">
          {FEATURES.map((f) => (
            <RollerCard key={f.id} {...f} />
          ))}
        </div>

        {/* Dot navigation */}
        <div className="roller-dots" role="tablist" aria-label="Carousel navigation">
          {FEATURES.map((f, i) => (
            <button
              key={f.id}
              ref={(el) => (dotsRef.current[i] = el)}
              className={`roller-dot ${i === 0 ? 'active' : ''}`}
              onClick={() => scrollToDot(i)}
              aria-label={`Go to ${f.title}`}
              role="tab"
              id={`roller-dot-${i}`}
            />
          ))}
        </div>
      </section>

      {/* ═════════════════════════════════════════
          3. PERSONALIZATION SECTION
      ═════════════════════════════════════════ */}
      <section className="pref-section" id="personalization" aria-label="Choose your learning style">
        <div className="pref-section-inner">
          <div className="pref-header animate-on-scroll">
            <div className="pref-header-label">Personalise Your Experience</div>
            <h2 className="pref-heading">How Would You Like to Learn?</h2>
            <p className="pref-subheading">
              Choose your preferred perspectives for personalised content and guidance
            </p>
          </div>

          <div className="pref-grid">
            {PREFERENCES.map((pref, i) => (
              <div key={pref.id} className={`animate-on-scroll animate-stagger-${i + 1}`}>
                <PreferenceCard
                  {...pref}
                  selected={selectedPreferences.includes(pref.id)}
                  onToggle={togglePreference}
                />
              </div>
            ))}
          </div>

          <div className="pref-continue-wrap animate-on-scroll">
            <p className="pref-selection-note">
              {selectedPreferences.length === 0
                ? 'Select at least one perspective to continue'
                : `${selectedPreferences.length} perspective${selectedPreferences.length > 1 ? 's' : ''} selected`}
            </p>
            <button
              className={`pref-continue-btn ${selectedPreferences.length > 0 ? 'enabled' : ''}`}
              onClick={handleContinue}
              disabled={selectedPreferences.length === 0}
              id="pref-continue-btn"
              aria-label="Continue to authentication"
            >
              Continue to Login
            </button>
          </div>
        </div>
      </section>

      {/* ═════════════════════════════════════════
          4. STATS STRIPE
      ═════════════════════════════════════════ */}
      <section className="stats-section" aria-label="Platform statistics">
        {[
          { num: '12K+', label: 'Students Helped' },
          { num: '94%',  label: 'Satisfaction Rate' },
          { num: '50+',  label: 'Licensed Therapists' },
          { num: '200+', label: 'Resources Available' },
        ].map((s) => (
          <div key={s.label} className="stat-item animate-on-scroll">
            <div className="stat-num">{s.num}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </section>

      <Footer />
    </div>
  );
}
