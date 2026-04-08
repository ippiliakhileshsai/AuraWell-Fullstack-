import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import VideoCard from '../components/ui/VideoCard';
import { contentApi } from '../api/contentApi';
import { usePreferenceStore } from '../store/preferenceStore';
import '../styles/global.css';
import './FeaturePage.css';

const PERSPECTIVE_TABS = [
  { id: 'all',           label: 'All' },
  { id: 'clinical',      label: 'Clinical' },
  { id: 'spiritual',     label: 'Mindfulness' },
  { id: 'research',      label: 'Research' },
  { id: 'inspirational', label: 'Inspirational' },
  { id: 'leaders',       label: 'Leaders' },
];

/**
 * Shared Feature Page Template
 * Used by all 5 feature deep-dive pages.
 */
export default function FeaturePage({
  featureId,
  title,
  label,
  description,
  heroColor,
  heroImage,
  greeting,
  greetingSubtitle,
  greetingText,
  children,
}) {
  const { selectedPreferences } = usePreferenceStore();
  const [videos, setVideos] = useState([]);
  const [articles, setArticles] = useState([]);
  const [activePref, setActivePref] = useState('all');
  const [loading, setLoading] = useState(true);
  const observerRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const els = document.querySelectorAll('.animate-on-scroll');
    observerRef.current = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    );
    els.forEach((el) => observerRef.current.observe(el));
    return () => observerRef.current?.disconnect();
  });

  useEffect(() => {
    setLoading(true);
    Promise.all([
      contentApi.getVideos({ feature: featureId, pref: activePref === 'all' ? null : activePref }),
      contentApi.getArticles({ feature: featureId, pref: activePref === 'all' ? null : activePref }),
    ]).then(([v, a]) => {
      setVideos(v.data);
      setArticles(a.data);
    }).finally(() => setLoading(false));
  }, [featureId, activePref]);

  return (
    <div className="feature-page">
      <Navbar />

      {/* ── Feature Hero ── */}
      <section
        className="feature-hero"
        style={{ background: heroColor }}
        aria-label={`${title} hero`}
      >
        {heroImage && (
          <img src={heroImage} alt="" className="feature-hero-bg" aria-hidden="true" />
        )}
        <div className="feature-hero-overlay" aria-hidden="true" />
        <div className="feature-hero-content">
          <div className="feature-hero-label animate-on-scroll">{label}</div>
          <h1 className="feature-hero-title animate-on-scroll animate-stagger-2">{title}</h1>
          <p className="feature-hero-desc animate-on-scroll animate-stagger-3">{description}</p>
          <button
            className="feature-hero-cta animate-on-scroll animate-stagger-4"
            onClick={() => document.getElementById('feature-content')?.scrollIntoView({ behavior: 'smooth' })}
            id={`${featureId}-hero-cta`}
          >
            Explore Resources
          </button>
        </div>
      </section>

      {/* ── Greeting / Expert Section ── */}
      {greeting && (
        <section className="feature-greeting section-md" aria-label="Expert greeting">
          <div className="container">
            <div className="feature-greeting-inner">
              <div className="feature-greeting-avatar">
                {greeting.charAt(0).toUpperCase()}
              </div>
              <div className="feature-greeting-text">
                <div className="text-label-caps animate-on-scroll">Guided By</div>
                <h2 className="feature-greeting-title animate-on-scroll animate-stagger-2">
                  {greeting}
                </h2>
                <p className="feature-greeting-sub animate-on-scroll animate-stagger-3">
                  {greetingSubtitle}
                </p>
                <p className="feature-greeting-body animate-on-scroll animate-stagger-4">
                  {greetingText}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── Extra Feature-Specific Content ── */}
      {children}

      {/* ── Content Library ── */}
      <section className="feature-content section-md" id="feature-content" aria-label="Video library">
        <div className="container">
          <div className="feature-content-header animate-on-scroll">
            <h2 className="feature-content-title">Video Library</h2>
            <p className="feature-content-sub">
              Curated videos filtered by your perspective preferences
            </p>
          </div>

          {/* Perspective Tabs */}
          <div className="perspective-tabs" role="tablist" aria-label="Content perspective filter">
            {PERSPECTIVE_TABS.map((tab) => (
              <button
                key={tab.id}
                className={`perspective-tab ${activePref === tab.id ? 'active' : ''}`}
                onClick={() => setActivePref(tab.id)}
                role="tab"
                aria-selected={activePref === tab.id}
                id={`tab-${tab.id}`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Video Grid */}
          {loading ? (
            <div className="content-loading">
              {[1, 2, 3].map((i) => (
                <div key={i} className="skeleton-card">
                  <div className="skeleton-thumb" />
                  <div className="skeleton-line w80" />
                  <div className="skeleton-line w60" />
                </div>
              ))}
            </div>
          ) : videos.length > 0 ? (
            <div className="video-grid">
              {videos.map((v) => (
                <div key={v.id} className="animate-on-scroll">
                  <VideoCard
                    {...v}
                    onClick={() => {}}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="content-empty">
              <p>No videos available for this filter. Try selecting a different perspective.</p>
            </div>
          )}

          {/* Articles */}
          {articles.length > 0 && (
            <div className="articles-section animate-on-scroll">
              <h3 className="articles-title">Articles & Guides</h3>
              <div className="articles-grid">
                {articles.map((a) => (
                  <div key={a.id} className="article-card hover-lift">
                    <div className="article-label text-label-caps">{a.perspective_tag}</div>
                    <h4 className="article-card-title">{a.title}</h4>
                    <p className="article-excerpt">{a.excerpt}</p>
                    <div className="article-footer">
                      <span className="article-read-time">{a.readTime}</span>
                      <button className="article-read-btn" id={`article-read-${a.id}`}>
                        Read →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
