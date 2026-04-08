import { useState } from 'react';
import { Calendar, Clock, Star, CheckCircle } from 'lucide-react';
import FeaturePage from './FeaturePage';
import { therapyApi } from '../api/therapyApi';
import { useUIStore } from '../store/uiStore';
import { useAuthStore } from '../store/authStore';
import './Therapy.css';

function TherapyBooking() {
  const [therapists, setTherapists] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [selected, setSelected] = useState(null);
  const [booked, setBooked] = useState(false);
  const { showToast } = useUIStore();
  const { user } = useAuthStore();

  const loadTherapists = async () => {
    if (loaded) return;
    const { data } = await therapyApi.getTherapists();
    setTherapists(data);
    setLoaded(true);
  };

  useState(() => { loadTherapists(); }, []);

  const handleBook = async (therapistId, slot) => {
    if (!user) { showToast('Please sign in to book a session', 'info'); return; }
    try {
      await therapyApi.createBooking(therapistId, slot);
      setBooked(true);
      showToast('Session booked! Check your email for confirmation.', 'success');
    } catch {
      showToast('Booking failed. Please try again.', 'error');
    }
  };

  return (
    <section className="therapy-booking-section section-md" aria-label="Book a therapy session">
      <div className="container">
        <div className="animate-on-scroll">
          <div className="text-label-caps">Our Therapists</div>
          <h2 className="therapy-section-title">Licensed Mental Health Professionals</h2>
          <p className="therapy-section-sub">
            All therapists are licensed, experienced, and specialise in student mental health
          </p>
        </div>

        <div className="therapist-grid">
          {therapists.map((t, i) => (
            <div key={t.id} className={`therapist-card animate-on-scroll animate-stagger-${i + 1}`}>
              <div className="therapist-avatar">{t.name.split(' ').map(n => n[0]).join('').slice(0, 2)}</div>
              <div className="therapist-info">
                <h3 className="therapist-name">{t.name}</h3>
                <p className="therapist-specialty">{t.specialty}</p>
                <p className="therapist-bio">{t.bio}</p>
                <div className="therapist-stats">
                  <span><Star size={12} fill="currentColor" /> {t.rating}</span>
                  <span>{t.sessions}+ sessions</span>
                  <span className={`therapist-status ${t.available ? 'available' : 'busy'}`}>
                    {t.available ? '● Available' : '○ Fully Booked'}
                  </span>
                </div>
              </div>
              {t.available && (
                <button
                  className="therapist-book-btn"
                  onClick={() => handleBook(t.id, Object.values(t.availability_json)[0][0])}
                  id={`book-therapist-${t.id}`}
                >
                  <Calendar size={14} />
                  Book Session
                </button>
              )}
            </div>
          ))}
        </div>

        {booked && (
          <div className="booking-success animate-on-scroll">
            <CheckCircle size={32} />
            <div>
              <p className="booking-success-title">Session Booked!</p>
              <p className="booking-success-sub">Check your email for the video call link.</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default function Therapy() {
  return (
    <FeaturePage
      featureId="therapy"
      title="Virtual Therapy"
      label="Connect"
      description="Book confidential sessions with licensed mental health professionals from the comfort of your space"
      heroColor="#4A6B5C"
      heroImage="/images/therapy.png"
      greeting="Dr. James Okafor"
      greetingSubtitle="Trauma-Informed Care Specialist · 8 Years Experience"
      greetingText="Therapy is a courageous act of self-care. Our licensed professionals specialize in the unique pressures students face — academic stress, identity questions, relationships, and life transitions. Video sessions are confidential, flexible, and tailored to you."
    >
      <TherapyBooking />
    </FeaturePage>
  );
}
