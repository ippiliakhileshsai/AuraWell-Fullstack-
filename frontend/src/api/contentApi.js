import client, { USE_MOCK } from './client';

// ── Mock Videos ──
const MOCK_VIDEOS = [
  {
    id: 1, title: 'Understanding Your Anxiety', duration: '12:34',
    thumbnail: null, perspective_tag: 'clinical', feature_tag: 'mental-health',
    label: 'Clinical Psychology', description: 'Learn the science behind anxiety and evidence-based techniques to manage it.',
  },
  {
    id: 2, title: 'Mindfulness for Stress Relief', duration: '18:20',
    thumbnail: null, perspective_tag: 'spiritual', feature_tag: 'mental-health',
    label: 'Mindfulness', description: 'A guided mindfulness session to calm your nervous system.',
  },
  {
    id: 3, title: 'Overcoming Depression: A Research View', duration: '24:15',
    thumbnail: null, perspective_tag: 'research', feature_tag: 'mental-health',
    label: 'Research & Science', description: 'Latest findings from neuroscience research on depression treatment.',
  },
  {
    id: 4, title: 'Leaders Who Faced Mental Health Challenges', duration: '16:40',
    thumbnail: null, perspective_tag: 'leaders', feature_tag: 'mental-health',
    label: 'Famous Leaders', description: 'Stories of world leaders who openly addressed mental health.',
  },
  {
    id: 5, title: 'Healing Through Spiritual Practice', duration: '22:05',
    thumbnail: null, perspective_tag: 'spiritual', feature_tag: 'self-healing',
    label: 'Spiritual & Mindfulness', description: 'Ancient wisdom meets modern healing in this powerful session.',
  },
  {
    id: 6, title: 'Cognitive Behavioral Therapy Explained', duration: '28:30',
    thumbnail: null, perspective_tag: 'clinical', feature_tag: 'therapy',
    label: 'Clinical Psychology', description: 'How CBT works and what to expect in your first session.',
  },
];

const MOCK_ARTICLES = [
  {
    id: 1, title: 'The Biology of Anxiety: What Happens in Your Brain',
    perspective_tag: 'research', feature_tag: 'mental-health', readTime: '8 min read',
    excerpt: 'New research reveals how the amygdala processes fear and anxiety, opening new treatment frontiers.',
  },
  {
    id: 2, title: '5 Mindfulness Practices for Busy Students',
    perspective_tag: 'spiritual', feature_tag: 'self-healing', readTime: '5 min read',
    excerpt: 'Simple practices you can do between classes to center yourself and reduce overwhelm.',
  },
  {
    id: 3, title: "What Therapy Is Really Like: A Student's Story",
    perspective_tag: 'inspirational', feature_tag: 'therapy', readTime: '6 min read',
    excerpt: "One student's journey through virtual therapy and the breakthroughs she experienced.",
  },
  {
    id: 4, title: 'Building Resilience: Lessons from World Leaders',
    perspective_tag: 'leaders', feature_tag: 'mental-health', readTime: '7 min read',
    excerpt: 'How history\'s greatest minds handled setbacks, failure, and self-doubt.',
  },
];

export const contentApi = {
  getVideos: async ({ feature, pref } = {}) => {
    if (USE_MOCK) {
      let data = [...MOCK_VIDEOS];
      if (feature) data = data.filter((v) => v.feature_tag === feature);
      if (pref && pref !== 'all') data = data.filter((v) => v.perspective_tag === pref);
      return { data };
    }
    return client.get('/content/videos', { params: { feature, pref } });
  },

  getArticles: async ({ feature, pref } = {}) => {
    if (USE_MOCK) {
      let data = [...MOCK_ARTICLES];
      if (feature) data = data.filter((a) => a.feature_tag === feature);
      if (pref && pref !== 'all') data = data.filter((a) => a.perspective_tag === pref);
      return { data };
    }
    return client.get('/content/articles', { params: { feature, pref } });
  },
};
