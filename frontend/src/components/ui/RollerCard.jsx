import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './RollerCard.css';

const THEME_GRADIENTS = {
  navy: 'linear-gradient(180deg, rgba(13,44,84,0) 0%, rgba(13,44,84,0.92) 100%)',
  sage: 'linear-gradient(180deg, rgba(74,107,92,0) 0%, rgba(74,107,92,0.92) 100%)',
  gold: 'linear-gradient(180deg, rgba(166,124,82,0) 0%, rgba(166,124,82,0.92) 100%)',
  lavender: 'linear-gradient(180deg, rgba(107,91,149,0) 0%, rgba(107,91,149,0.92) 100%)',
  'sage-light': 'linear-gradient(180deg, rgba(122,155,138,0) 0%, rgba(122,155,138,0.92) 100%)',
};

export default function RollerCard({ id, title, label, description, image, theme, ctaText = 'Explore' }) {
  const navigate = useNavigate();
  const gradient = THEME_GRADIENTS[theme] || THEME_GRADIENTS.navy;

  return (
    <div
      className={`roller-card card-${theme}`}
      onClick={() => navigate(`/feature/${id}`)}
      id={`roller-card-${id}`}
      role="button"
      tabIndex={0}
      aria-label={`Navigate to ${title}`}
      onKeyDown={(e) => e.key === 'Enter' && navigate(`/feature/${id}`)}
    >
      <div className="roller-card-image-wrapper">
        {image ? (
          <img src={image} alt={title} className="roller-card-image" loading="lazy" />
        ) : (
          <div className="roller-card-placeholder" />
        )}
        <div className="roller-card-overlay" style={{ background: gradient }}>
          <div className="roller-card-label">{label}</div>
          <h3 className="roller-card-title">{title}</h3>
          <p className="roller-card-description">{description}</p>
          <div className="roller-card-cta">
            {ctaText}
            <ArrowRight size={15} className="roller-cta-icon" />
          </div>
        </div>
      </div>
    </div>
  );
}
