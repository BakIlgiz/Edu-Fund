'use client';

import { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { signIn } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await signIn(email, password);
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
          <h1>Welcome Back</h1>
          <p>Log in to your EduFund account to continue your journey</p>
          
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
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                className="form-input"
              />
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="btn-primary full-width"
            >
              {loading ? 'Signing In...' : 'Log In'}
            </button>
          </form>
          
          <div className="signup-link">
            <p>Don't have an account? <a href="/signupPage">Sign up</a></p>
          </div>
        </div>
      </div>
    </div>
  );
}