'use client';

import { useAuth } from '../../contexts/AuthContext';
import { useAccount, useConnect, useDisconnect, useBalance } from 'wagmi';
import { injected } from 'wagmi/connectors';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function ConnectWalletPage() {
  const { user } = useAuth();
  const { address, isConnected } = useAccount();
  const { connect } = useConnect();
  const { disconnect } = useDisconnect();
  const { data: balance } = useBalance({ address });
  const router = useRouter();

  useEffect(() => {
    if (isConnected && address) {
      router.push('/');
    }
  }, [isConnected, address, router]);

  const handleConnect = () => {
    try {
      connect({ connector: injected() });
    } catch (error) {
      console.log('Connection error:', error);
      alert('Please install MetaMask or another Ethereum wallet');
    }
  };

  if (isConnected && address) {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="navbar">
          <div className="logo"><a href="/">EduFund</a></div>
          <nav className="nav-container">
            <a href="/" className="nav-link">Home</a>
            <a href="/how-it-works" className="nav-link">How it Works</a>
            <a href="/students" className="nav-link">Students</a>
            <a href="/loginPage" className="nav-link">Log In</a>
          </nav>
        </header>

        <div className="login-container">
          <div className="login-card">
            <h1>Wallet Connected! 🎉</h1>
            <p>Your wallet is successfully connected. You can now support students or create your profile.</p>
            
            <div className="action-buttons">
              <a href="/students" className="btn-primary full-width">
                👀 Explore Students
              </a>
              
              {user?.role === 'student' && (
                <a href="/student-profile" className="btn-outline full-width">
                  🎓 Create/Edit Profile
                </a>
              )}
              
              <a href="/" className="btn-outline full-width">
                🏠 Return to Home
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="navbar">
        <div className="logo"><a href="/">EduFund</a></div>
        <nav className="nav-container">
          <a href="/" className="nav-link">Home</a>
          <a href="/how-it-works" className="nav-link">How it Works</a>
          <a href="/students" className="nav-link">Students</a>
          <a href="/loginPage" className="nav-link">Log In</a>
        </nav>
      </header>

      <div className="login-container">
        <div className="login-card">
          <h1>Connect Your Wallet</h1>
          <p>Connect your Ethereum wallet to start supporting students or create your student profile</p>

          <div className="connect-options">
            <button onClick={handleConnect} className="connect-metamask-btn">
              <span>🦊</span>
              Connect MetaMask
            </button>

            <div className="wallet-help">
              <p>Don't have a wallet? Install MetaMask extension</p>
            </div>

            <div className="benefits-card">
              <h3>Why connect wallet?</h3>
              <ul>
                <li>• Support students with transparent ETH donations</li>
                <li>• Create and manage your student profile</li>
                <li>• Track your donation history on blockchain</li>
                <li>• Receive NFT badges for achievements</li>
              </ul>
            </div>
          </div>

          <div className="help-section">
            <p>Need help with your wallet?</p>
            <div className="help-links">
              <a href="https://metamask.io/download/" target="_blank" rel="noopener noreferrer">
                Download MetaMask
              </a>
              <a href="/how-it-works">
                How it Works
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}