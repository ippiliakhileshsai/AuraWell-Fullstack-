import { useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, User, LogOut, LayoutDashboard } from 'lucide-react';
import { useUIStore } from '../../store/uiStore';
import { useAuthStore } from '../../store/authStore';
import './Navbar.css';

export default function Navbar({ forceSolid = false, forceLight = false }) {
  const { navScrolled, setNavScrolled, menuOpen, toggleMenu, closeMenu } = useUIStore();
  const { user, isIncognito, logout } = useAuthStore();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [setNavScrolled]);

  useEffect(() => { closeMenu(); }, [location.pathname]);

  const isSolid = forceSolid || navScrolled;
  const isLightMode = forceLight;

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <>
      <nav className={`navbar ${isSolid ? 'scrolled' : ''} ${isLightMode ? 'light-mode' : ''}`}>
        <div className="navbar-inner">
          {/* Left — Menu */}
          <div className="navbar-left">
            <button
              className="menu-button"
              onClick={toggleMenu}
              aria-label="Toggle menu"
              id="navbar-menu-toggle"
            >
              {menuOpen ? 'Close' : 'Menu'}
            </button>
          </div>

          {/* Center — Logo */}
          <div className="navbar-center">
            <Link to="/" className="navbar-logo" aria-label="AuraWell home">
              AuraWell
            </Link>
          </div>

          {/* Right — Icons */}
          <div className="navbar-right">
            <button className="navbar-icon-btn" aria-label="Search" id="navbar-search">
              <Search size={18} strokeWidth={1.5} />
            </button>

            {user ? (
              <div className="navbar-user-menu">
                <button className="navbar-icon-btn" aria-label="Dashboard" id="navbar-dashboard"
                  onClick={() => navigate('/dashboard')}>
                  <LayoutDashboard size={18} strokeWidth={1.5} />
                </button>
                <button className="navbar-icon-btn" aria-label="Logout" id="navbar-logout"
                  onClick={handleLogout}>
                  <LogOut size={18} strokeWidth={1.5} />
                </button>
              </div>
            ) : (
              <Link to="/auth" className="navbar-icon-btn" aria-label="Sign in" id="navbar-signin">
                <User size={18} strokeWidth={1.5} />
              </Link>
            )}
          </div>
        </div>
      </nav>

      {/* Mobile / Full-screen Menu */}
      <div className={`navbar-overlay ${menuOpen ? 'open' : ''}`} onClick={closeMenu} />
      <div className={`navbar-drawer ${menuOpen ? 'open' : ''}`}>
        <div className="drawer-logo">AuraWell</div>
        <nav className="drawer-nav">
          <Link to="/" className="drawer-link">Home</Link>
          <Link to="/feature/mental-health" className="drawer-link">Mental Health</Link>
          <Link to="/feature/therapy" className="drawer-link">Virtual Therapy</Link>
          <Link to="/feature/support-groups" className="drawer-link">Support Groups</Link>
          <Link to="/feature/character" className="drawer-link">Character Decode</Link>
          <Link to="/feature/self-healing" className="drawer-link">Self-Healing</Link>
          {user ? (
            <>
              <Link to="/dashboard" className="drawer-link">Dashboard</Link>
              <button className="drawer-link drawer-logout" onClick={handleLogout}>Sign Out</button>
            </>
          ) : (
            <Link to="/auth" className="drawer-link drawer-cta">Sign In</Link>
          )}
        </nav>
        <div className="drawer-footer">© 2026 AuraWell</div>
      </div>
    </>
  );
}
