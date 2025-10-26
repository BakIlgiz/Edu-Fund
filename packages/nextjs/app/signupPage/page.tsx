'use client';

import { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useRouter } from 'next/navigation';

export default function SignUpPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'student' | 'donator'>('student');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { signUp } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await signUp(email, password, role);
      router.push('/students');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <header className="navbar">
        <div className="logo"><a href="/">EduFund</a></div>
        <nav className="nav-container">
          <a href="/" className="nav-link">Home</a>
          <a href="/how-it-works" className="nav-link">How it Works</a>
          <a href="/students" className="nav-link">Students</a>
          <a href="/connect-wallet" className="connect-wallet-btn">🔗 Connect Wallet</a>
        </nav>
      </header>

      <div className="login-container">
        <div className="login-card">
          <h1>Join EduFund</h1>
          <p>Create your account to start your educational journey or support students</p>
          
          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group">
              <label htmlFor="email" className="form-label">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="password" className="form-label">
                Password (min 8 characters)
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                minLength={8}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                I want to:
              </label>
              <div className="role-options">
                <label className="role-option">
                  <input
                    type="radio"
                    name="role"
                    value="student"
                    checked={role === 'student'}
                    onChange={(e) => setRole(e.target.value as 'student')}
                    className="role-radio"
                  />
                  <span className="role-text">🎓 Sign up as Student</span>
                </label>
                <label className="role-option">
                  <input
                    type="radio"
                    name="role"
                    value="donator"
                    checked={role === 'donator'}
                    onChange={(e) => setRole(e.target.value as 'donator')}
                    className="role-radio"
                  />
                  <span className="role-text">💰 Sign up as Donator</span>
                </label>
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="btn-primary full-width"
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>
          
          <div className="signup-link">
            <p>Already have an account? <a href="/loginPage">Log in</a></p>
          </div>
        </div>
      </div>
    </div>
  );
}