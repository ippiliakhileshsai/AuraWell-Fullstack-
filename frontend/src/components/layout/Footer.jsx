import { Link } from 'react-router-dom';
import './Footer.css';

const FOOTER_LINKS = {
  Features: [
    { label: 'Mental Health Issues', to: '/feature/mental-health' },
    { label: 'Virtual Therapy', to: '/feature/therapy' },
    { label: 'Support Groups', to: '/feature/support-groups' },
    { label: 'Character Decode', to: '/feature/character' },
    { label: 'Self-Healing', to: '/feature/self-healing' },
  ],
  Resources: [
    { label: 'Crisis Support', to: '/crisis' },
    { label: 'Articles & Guides', to: '/articles' },
    { label: 'Video Library', to: '/videos' },
    { label: 'Community Forum', to: '/community' },
  ],
  About: [
    { label: 'Our Mission', to: '/mission' },
    { label: 'Our Team', to: '/team' },
    { label: 'Partner Therapists', to: '/therapists' },
    { label: 'Student Stories', to: '/stories' },
  ],
  Support: [
    { label: 'Help Center', to: '/help' },
    { label: 'Contact Us', to: '/contact' },
    { label: 'FAQ', to: '/faq' },
    { label: 'Feedback', to: '/feedback' },
  ],
};

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">AuraWell</div>
            <p className="footer-tagline">
              Mental wellness for students.<br />
              Your journey to wellbeing starts here.
            </p>
          </div>

          <div className="footer-grid">
            {Object.entries(FOOTER_LINKS).map(([col, links]) => (
              <div key={col} className="footer-col">
                <h4 className="footer-col-title">{col}</h4>
                <ul className="footer-links">
                  {links.map((link) => (
                    <li key={link.to}>
                      <Link to={link.to} className="footer-link">{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">© 2026 AuraWell. All rights reserved.</p>
          <div className="footer-legal">
            <Link to="/privacy" className="footer-legal-link">Privacy Policy</Link>
            <Link to="/terms" className="footer-legal-link">Terms of Service</Link>
            <Link to="/cookies" className="footer-legal-link">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
