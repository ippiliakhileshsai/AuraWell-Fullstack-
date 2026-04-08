import client, { USE_MOCK } from './client';

const MOCK_GROUPS = [
  {
    id: 1, name: 'Anxiety Warriors', mood_tag: 'anxiety',
    description: 'A safe space for students dealing with anxiety. Share, support, and grow together.',
    member_count: 47, max_members: 100, is_member: false,
  },
  {
    id: 2, name: 'Beyond the Blues', mood_tag: 'depression',
    description: 'Finding light together. A compassionate community for those navigating depression.',
    member_count: 31, max_members: 100, is_member: true,
  },
  {
    id: 3, name: 'Heartbreak to Healing', mood_tag: 'breakup',
    description: 'Moving forward after loss. Peer support from people who truly understand.',
    member_count: 23, max_members: 100, is_member: false,
  },
  {
    id: 4, name: 'Exam Stress Survivors', mood_tag: 'stress',
    description: 'Managing academic pressure as a team. Tools, tips, and solidarity.',
    member_count: 62, max_members: 100, is_member: false,
  },
];

const MOCK_POSTS = [
  {
    id: 1, user: { name: 'Anonymous Student', initials: 'AS' },
    content: 'Had my first panic attack this week during finals prep. Your support last week really helped me get through it. Thank you all 💙',
    created_at: new Date(Date.now() - 3600000 * 2).toISOString(), likes: 12,
  },
  {
    id: 2, user: { name: 'J. Park', initials: 'JP' },
    content: 'Just scheduled my first therapy session. Nervous but hopeful. Anyone else gone through this?',
    created_at: new Date(Date.now() - 3600000 * 5).toISOString(), likes: 8,
  },
  {
    id: 3, user: { name: 'Counselor Maya', initials: 'CM', isStaff: true },
    content: '📌 Reminder: Our weekly check-in call is this Thursday at 7PM. Everyone is welcome, no pressure to speak.',
    created_at: new Date(Date.now() - 3600000 * 24).toISOString(), likes: 21,
  },
];

export const groupsApi = {
  getGroups: async ({ moodTag } = {}) => {
    if (USE_MOCK) {
      let data = [...MOCK_GROUPS];
      if (moodTag) data = data.filter((g) => g.mood_tag === moodTag);
      return { data };
    }
    return client.get('/groups', { params: { mood_tag: moodTag } });
  },

  joinGroup: async (groupId) => {
    if (USE_MOCK) {
      await new Promise((r) => setTimeout(r, 400));
      return { data: { message: 'Joined group' } };
    }
    return client.post(`/groups/${groupId}/join`);
  },

  getPosts: async (groupId) => {
    if (USE_MOCK) return { data: MOCK_POSTS };
    return client.get(`/groups/${groupId}/posts`);
  },

  createPost: async (groupId, content) => {
    if (USE_MOCK) {
      const newPost = {
        id: Date.now(), user: { name: 'You', initials: 'YO' },
        content, created_at: new Date().toISOString(), likes: 0,
      };
      return { data: newPost };
    }
    return client.post(`/groups/${groupId}/posts`, { content });
  },
};
