import client, { USE_MOCK } from './client';

const MOCK_THERAPISTS = [
  {
    id: 1, name: 'Dr. Sarah Mitchell', specialty: 'Anxiety & Depression',
    bio: 'Licensed Clinical Psychologist with 12 years of experience helping university students navigate mental health challenges.',
    rating: 4.9, sessions: 847, available: true,
    availability_json: { monday: ['10:00', '14:00', '16:00'], wednesday: ['09:00', '11:00'], friday: ['13:00', '15:00'] }
  },
  {
    id: 2, name: 'Dr. James Okafor', specialty: 'Mindfulness & Trauma',
    bio: 'Specializing in trauma-informed care and mindfulness-based cognitive therapy for emerging adults.',
    rating: 4.8, sessions: 623, available: true,
    availability_json: { tuesday: ['10:00', '12:00', '15:00'], thursday: ['09:00', '14:00'] }
  },
  {
    id: 3, name: 'Dr. Emma Liang', specialty: 'Relationships & Identity',
    bio: 'Expert in identity development, relationship dynamics, and academic stress for college-aged clients.',
    rating: 4.95, sessions: 391, available: false,
    availability_json: { monday: ['09:00', '11:00'], thursday: ['10:00', '14:00', '16:00'] }
  },
];

const MOCK_BOOKINGS = [
  {
    id: 1, therapist: MOCK_THERAPISTS[0], slot_datetime: new Date(Date.now() + 86400000 * 3).toISOString(),
    status: 'confirmed', meet_url: 'https://meet.google.com/abc-defg-hij'
  }
];

export const therapyApi = {
  getTherapists: async ({ specialty } = {}) => {
    if (USE_MOCK) {
      let data = [...MOCK_THERAPISTS];
      if (specialty) data = data.filter((t) => t.specialty.toLowerCase().includes(specialty.toLowerCase()));
      return { data };
    }
    return client.get('/therapy/therapists', { params: { specialty } });
  },

  createBooking: async (therapistId, slotDatetime) => {
    if (USE_MOCK) {
      await new Promise((r) => setTimeout(r, 800));
      return { data: { message: 'Booking confirmed!', booking_id: Date.now() } };
    }
    return client.post('/therapy/bookings', { therapist_id: therapistId, slot_datetime: slotDatetime });
  },

  getMyBookings: async () => {
    if (USE_MOCK) return { data: MOCK_BOOKINGS };
    return client.get('/therapy/my-bookings');
  },
};
