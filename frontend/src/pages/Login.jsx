import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock, User, AlertCircle } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import useAuthStore from '../store/authStore';
import { usePreferenceStore } from '../store/preferenceStore';
import { useUIStore } from '../store/uiStore';
import '../styles/global.css';
import './Login.css';

export default function Login() {
  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPw, setShowPw] = useState(false);

  const { login, register, isLoading, error, clearError } = useAuthStore();
  const { selectedPreferences } = usePreferenceStore();
  const { showToast } = useUIStore();
  const navigate = useNavigate();

  const handleModeSwitch = (newMode) => {
    setMode(newMode);
    clearError();
    setEmail('');
    setPassword('');
    setName('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;

    // Client-side validation
    if (mode === 'signup' && password.length < 6) {
      showToast('Password must be at least 6 characters', 'error');
      return;
    }
    if (mode === 'signup' && !name.trim()) {
      showToast('Please enter your full name', 'error');
      return;
    }

    let result;
    if (mode === 'login') {
      result = await login(email.trim(), password);
    } else {
      result = await register(email.trim(), password, name.trim());
    }

    if (result.success) {
      showToast(
        mode === 'login' ? 'Welcome back! 👋' : 'Account created! Welcome to AuraWell 🌿',
        'success'
      );
      navigate('/dashboard');
    }
    // If not success, error is auto-set in the store and shown below the form
  };

  const handleIncognito = () => {
    navigate('/');
  };

  const isFormValid = email.trim() && password.trim() &&
    (mode === 'login' || name.trim());

  return (
    <div className="login-page">
      <Navbar forceSolid forceLight />

      <div className="login-container">
        {/* Brand */}
        <div className="login-brand">
          <Link to="/" className="login-logo">AuraWell</Link>
          <h1 className="login-title">
            {mode === 'login' ? 'Welcome back' : 'Create your account'}
          </h1>
          <p className="login-subtitle">
            {mode === 'login'
              ? 'Sign in to continue your wellness journey'
              : 'Start your personalised mental wellness journey'}
          </p>
        </div>

        {/* Google OAuth — placeholder until Google client ID is configured */}
        <button
          className="google-btn"
          onClick={() => showToast('Google sign-in coming soon. Use email & password below.', 'info')}
          id="google-signin-btn"
          aria-label="Sign in with Google"
          type="button"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
          Continue with Google
        </button>

        {/* Divider */}
        <div className="login-divider">
          <span className="login-divider-text">or</span>
        </div>

        {/* Error Banner */}
        {error && (
          <div className="login-error" role="alert" aria-live="polite">
            <AlertCircle size={15} />
            <span>{error}</span>
          </div>
        )}

        {/* Email/PW Form */}
        <form className="login-form" onSubmit={handleSubmit} noValidate>
          {mode === 'signup' && (
            <div className="input-group">
              <User size={16} className="input-icon" />
              <input
                type="text"
                className="login-input"
                placeholder="Full Name"
                value={name}
                onChange={(e) => { setName(e.target.value); clearError(); }}
                required
                id="signup-name-input"
                aria-label="Full name"
                autoComplete="name"
              />
            </div>
          )}

          <div className="input-group">
            <Mail size={16} className="input-icon" />
            <input
              type="email"
              className="login-input"
              placeholder="Email address"
              value={email}
              onChange={(e) => { setEmail(e.target.value); clearError(); }}
              required
              autoComplete="email"
              id="email-input"
              aria-label="Email address"
            />
          </div>

          <div className="input-group">
            <Lock size={16} className="input-icon" />
            <input
              type={showPw ? 'text' : 'password'}
              className="login-input"
              placeholder={mode === 'signup' ? 'Password (min. 6 characters)' : 'Password'}
              value={password}
              onChange={(e) => { setPassword(e.target.value); clearError(); }}
              required
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              id="password-input"
              aria-label="Password"
            />
            <button
              type="button"
              className="input-toggle"
              onClick={() => setShowPw(!showPw)}
              aria-label={showPw ? 'Hide password' : 'Show password'}
            >
              {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>

          {mode === 'login' && (
            <div className="forgot-row">
              <button
                type="button"
                className="forgot-link"
                id="forgot-password-btn"
                onClick={() => showToast('Password reset email sent — check your inbox.', 'info')}
              >
                Forgot password?
              </button>
            </div>
          )}

          <button
            type="submit"
            className={`login-submit-btn ${isLoading ? 'loading' : ''}`}
            disabled={isLoading || !isFormValid}
            id="login-submit-btn"
          >
            {isLoading
              ? 'Please wait…'
              : mode === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        {/* Mode toggle */}
        <p className="login-toggle">
          {mode === 'login' ? "Don't have an account?" : 'Already have an account?'}{' '}
          <button
            className="login-toggle-btn"
            onClick={() => handleModeSwitch(mode === 'login' ? 'signup' : 'login')}
            id="auth-mode-toggle"
            type="button"
          >
            {mode === 'login' ? 'Sign up' : 'Sign in'}
          </button>
        </p>

        {/* Incognito */}
        <button
          className="incognito-btn"
          onClick={handleIncognito}
          id="incognito-btn"
          aria-label="Explore without creating an account"
          type="button"
        >
          Explore without an account
        </button>
      </div>
    </div>
  );
}
