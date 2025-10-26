'use client';

import { useAccount, useDisconnect, useBalance } from 'wagmi';
import { useAuth } from '../contexts/AuthContext';
import { LogoutButton } from '../components/LogoutButton';
import { UserEmail } from '../components/UserEmail';
import { StudentProfileButton } from '../components/StudentProfileButton';

export default function Home() {
  const { address, isConnected } = useAccount();
  const { disconnect } = useDisconnect();
  const { data: balance } = useBalance({ address });
  const { user, signOut } = useAuth();

  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <div className="min-h-screen bg-white">
      <header className="navbar">
        <div className="logo"><a href="/">EduFund</a></div>
        <nav className="nav-container">
          <a href="/how-it-works" className="nav-link">How it Works</a>
          <a href="/students" className="nav-link">Students</a>
          
          {user ? (
            <div className="user-nav-section">
              <UserEmail />
              {user.role === 'student' && <StudentProfileButton />}
              
              {isConnected && address && balance && (
                <div className="balance-display">
                  <div className="balance-label">BALANCE</div>
                  <div className="balance-amount">{parseFloat(balance.formatted).toFixed(4)} ETH</div>
                </div>
              )}

              {isConnected && address ? (
                <div className="dropdown dropdown-end">
                  <div tabIndex={0} role="button" className="wallet-address-btn">
                    <span>🟢</span>
                    {address.slice(0, 6)}...{address.slice(-4)}
                  </div>
                  <ul tabIndex={0} className="dropdown-content">
                    <li>
                      <button onClick={() => navigator.clipboard.writeText(address)}>
                        📋 Copy Address
                      </button>
                    </li>
                    <li>
                      <a href={`https://etherscan.io/address/${address}`} target="_blank" rel="noopener noreferrer">
                        🔍 View on Explorer
                      </a>
                    </li>
                    <li>
                      <button onClick={() => disconnect()}>
                        🚪 Disconnect
                      </button>
                    </li>
                  </ul>
                </div>
              ) : (
                <a href="/connect-wallet" className="connect-wallet-btn">
                  🔗 Connect Wallet
                </a>
              )}

              <LogoutButton />
            </div>
          ) : (
            <a href="/loginPage" className="login-btn">
              🔑 Log In
            </a>
          )}
        </nav>
      </header>

      <section className="hero">
        <div className="hero-text">
          <h1>Empower Education Through Transparency</h1>
          <p>Support talented students directly through blockchain-based donations. Every contribution is recorded on-chain for full transparency.</p>
          <div className="hero-buttons">
            <a href="/students" className="btn-primary">
              👀 Explore Students
            </a>
            <a href="/how-it-works" className="btn-outline">
              How it Works
            </a>
          </div>
        </div>
        <div className="hero-image">
          <img src="/edu.png" alt="Education illustration" />
        </div>
      </section>

      <footer>
        <p>© 2025 EduFund. Built with ❤️ at ETH Bishkek Hackathon.</p>
      </footer>
    </div>
  );
}