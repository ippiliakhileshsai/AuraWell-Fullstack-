import { Check } from 'lucide-react';
import './PreferenceCard.css';

export default function PreferenceCard({ id, title, description, icon: Icon, selected, onToggle }) {
  return (
    <div
      className={`pref-card ${selected ? 'selected' : ''}`}
      onClick={() => onToggle(id)}
      id={`pref-card-${id}`}
      role="checkbox"
      aria-checked={selected}
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onToggle(id)}
    >
      <div className="pref-card-icon">
        {Icon && <Icon size={32} strokeWidth={1.2} />}
      </div>
      <h3 className="pref-card-title">{title}</h3>
      <p className="pref-card-desc">{description}</p>

      <div className={`pref-checkmark ${selected ? 'visible' : ''}`} aria-hidden="true">
        <Check size={13} strokeWidth={3} />
      </div>
    </div>
  );
}
