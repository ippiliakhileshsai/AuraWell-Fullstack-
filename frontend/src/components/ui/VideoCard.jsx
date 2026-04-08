import { Play, Clock } from 'lucide-react';
import './VideoCard.css';

// Placeholder gradient colors per perspective
const PALETTE = {
  clinical: ['#0D2C54', '#1a3a5c'],
  spiritual: ['#4A6B5C', '#5F8170'],
  inspirational: ['#A67C52', '#C49A6C'],
  research: ['#2C3E50', '#3d5166'],
  leaders: ['#6B5B95', '#8774B3'],
  default: ['#1C1C1C', '#2d2d2d'],
};

export default function VideoCard({ id, title, label, description, thumbnail, duration, perspective_tag, onClick }) {
  const [c1, c2] = PALETTE[perspective_tag] || PALETTE.default;

  return (
    <div
      className="video-card"
      onClick={onClick}
      id={`video-card-${id}`}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onClick?.()}
    >
      <div className="video-card-thumb">
        {thumbnail ? (
          <img src={thumbnail} alt={title} className="video-card-img" loading="lazy" />
        ) : (
          <div
            className="video-card-placeholder"
            style={{ background: `linear-gradient(135deg, ${c1}, ${c2})` }}
          />
        )}
        <div className="video-card-play">
          <Play size={20} fill="currentColor" strokeWidth={0} />
        </div>
        {duration && (
          <div className="video-card-duration">
            <Clock size={10} strokeWidth={2} />
            {duration}
          </div>
        )}
      </div>
      <div className="video-card-body">
        {label && <div className="video-card-label">{label}</div>}
        <h4 className="video-card-title">{title}</h4>
        {description && <p className="video-card-desc">{description}</p>}
      </div>
    </div>
  );
}
