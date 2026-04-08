import { useState, useEffect } from 'react';
import { Users, MessageCircle, Send } from 'lucide-react';
import FeaturePage from './FeaturePage';
import { groupsApi } from '../api/groupsApi';
import { useAuthStore } from '../store/authStore';
import { useUIStore } from '../store/uiStore';
import './SupportGroups.css';

function GroupsSection() {
  const [groups, setGroups] = useState([]);
  const [activeGroup, setActiveGroup] = useState(null);
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState('');
  const { user } = useAuthStore();
  const { showToast } = useUIStore();

  useEffect(() => {
    groupsApi.getGroups().then(({ data }) => setGroups(data));
  }, []);

  const openGroup = async (g) => {
    setActiveGroup(g);
    const { data } = await groupsApi.getPosts(g.id);
    setPosts(data);
  };

  const handleJoin = async (groupId) => {
    if (!user) { showToast('Please sign in to join groups', 'info'); return; }
    await groupsApi.joinGroup(groupId);
    setGroups((gs) => gs.map((g) => g.id === groupId ? { ...g, is_member: true, member_count: g.member_count + 1 } : g));
    showToast('Joined group! Welcome 💙', 'success');
  };

  const handlePost = async () => {
    if (!newPost.trim()) return;
    if (!user) { showToast('Please sign in to post', 'info'); return; }
    const { data } = await groupsApi.createPost(activeGroup.id, newPost);
    setPosts((p) => [data, ...p]);
    setNewPost('');
  };

  return (
    <section className="groups-section section-md" aria-label="Support groups">
      <div className="container">
        <div className="animate-on-scroll">
          <div className="text-label-caps">Community</div>
          <h2 className="groups-title">Find Your Support Group</h2>
          <p className="groups-sub">Join communities of students facing similar challenges</p>
        </div>

        <div className="groups-layout">
          {/* Group List */}
          <div className="group-list">
            {groups.map((g, i) => (
              <div
                key={g.id}
                className={`group-card animate-on-scroll animate-stagger-${i + 1} ${activeGroup?.id === g.id ? 'active' : ''}`}
                onClick={() => openGroup(g)}
                id={`group-card-${g.id}`}
                role="button"
                tabIndex={0}
              >
                <div className="group-card-icon"><Users size={20} /></div>
                <div className="group-card-info">
                  <h3 className="group-card-name">{g.name}</h3>
                  <p className="group-card-desc">{g.description}</p>
                  <div className="group-card-meta">
                    <span>{g.member_count} members</span>
                    <span className={`group-tag tag-${g.mood_tag}`}>{g.mood_tag}</span>
                  </div>
                </div>
                {g.is_member ? (
                  <span className="group-member-badge">Member</span>
                ) : (
                  <button
                    className="group-join-btn"
                    onClick={(e) => { e.stopPropagation(); handleJoin(g.id); }}
                    id={`join-group-${g.id}`}
                  >
                    Join
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Chat Room */}
          {activeGroup && (
            <div className="chat-room animate-on-scroll">
              <div className="chat-header">
                <h3 className="chat-title">{activeGroup.name}</h3>
                <span className="chat-members">{activeGroup.member_count} members</span>
              </div>
              <div className="chat-messages">
                {posts.map((p) => (
                  <div key={p.id} className={`chat-message ${p.user?.isStaff ? 'staff' : ''}`}>
                    <div className="chat-avatar">{p.user?.initials || '?'}</div>
                    <div className="chat-bubble">
                      <div className="chat-user-name">
                        {p.user?.name}
                        {p.user?.isStaff && <span className="staff-badge">Staff</span>}
                      </div>
                      <p className="chat-text">{p.content}</p>
                      <div className="chat-time">
                        {new Date(p.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                        {p.likes > 0 && <span> · ❤️ {p.likes}</span>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="chat-input-row">
                <input
                  type="text"
                  className="chat-input"
                  placeholder="Share something supportive…"
                  value={newPost}
                  onChange={(e) => setNewPost(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handlePost()}
                  id="chat-message-input"
                />
                <button className="chat-send-btn" onClick={handlePost} id="chat-send-btn" aria-label="Send message">
                  <Send size={16} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default function SupportGroups() {
  return (
    <FeaturePage
      featureId="support-groups"
      title="Support Groups & Counseling"
      label="Belong"
      description="Find your community, share your story, and heal together with peers who truly understand"
      heroColor="#A67C52"
      heroImage="/images/support-groups.png"
      greeting="Counselor Maya Patel"
      greetingSubtitle="Group Therapy Specialist · Peer Support Facilitator"
      greetingText="Healing happens in community. Our peer support groups are safe, confidential spaces where students come together to share, listen, and grow. Every group is either peer-led or counselor-facilitated — you choose what feels right for you."
    >
      <GroupsSection />
    </FeaturePage>
  );
}
