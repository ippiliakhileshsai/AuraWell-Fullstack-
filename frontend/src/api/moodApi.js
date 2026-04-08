import client, { USE_MOCK } from './client';

const MOCK_MOOD_HISTORY = Array.from({ length: 30 }, (_, i) => ({
  id: i + 1,
  score: Math.floor(Math.random() * 4) + 5,
  note: null,
  logged_at: new Date(Date.now() - (29 - i) * 86400000).toISOString(),
}));

export const moodApi = {
  logMood: async (score, note = '') => {
    if (USE_MOCK) {
      await new Promise((r) => setTimeout(r, 400));
      return { data: { message: 'Mood logged', mood_id: Date.now() } };
    }
    return client.post('/mood/log', { score, note });
  },

  getMoodHistory: async (days = 30) => {
    if (USE_MOCK) return { data: MOCK_MOOD_HISTORY };
    return client.get('/mood/history', { params: { days } });
  },
};
