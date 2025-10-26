'use client';

import { useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useAccount, useDisconnect, useBalance } from 'wagmi';
import { LogoutButton } from '../../components/LogoutButton';
import { UserEmail } from '../../components/UserEmail';
import { StudentProfileButton } from '../../components/StudentProfileButton';

function HowItWorksSection() {
  useEffect(() => {
    let sections = document.querySelectorAll('.section');
    let current = 0;
    let isScrolling = false;

    function showSection(index: number) {
      sections.forEach((sec, i) => {
        if (sec.classList.contains('active')) {
          sec.classList.remove('active');
        }
        if (i === index) {
          sec.classList.add('active');
        }
      });
      current = index;
    }

    function scrollSection(delta: number) {
      if (isScrolling) return;
      isScrolling = true;
      
      if (delta > 0) {
        current = (current + 1) % sections.length;
      } else {
        current = (current - 1 + sections.length) % sections.length;
      }
      
      showSection(current);
      setTimeout(() => {
        isScrolling = false;
      }, 600);
    }

    const handleWheel = (e: WheelEvent) => {
      scrollSection(e.deltaY);
    };

    window.addEventListener('wheel', handleWheel);

    return () => {
      window.removeEventListener('wheel', handleWheel);
    };
  }, []);

  return null;
}

export default function HowItWorks() {
  const { user } = useAuth();
  const { address, isConnected } = useAccount();
  const { disconnect } = useDisconnect();
  const { data: balance } = useBalance({ address });

  return (
    <div className="min-h-screen bg-white">
      <header className="navbar">
        <div className="logo"><a href="/">EduFund</a></div>
        <nav className="nav-container">
          <a href="/" className="nav-link">Home</a>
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

      <div className="sections-container">
        <section className="section active">
          <div className="content fade-in">
            <h1>How EduFund Works</h1>
            <p>Students register their profile and goals. Donors select students to support directly with ETH. Students receive NFT badges upon achieving their goals.</p>
            <p className="scroll-indicator">Scroll slightly down to learn more⬇️</p>
          </div>
        </section>

        <section className="section">
          <div className="content fade-in">
            <h1>About EduFund</h1>
            <p>EduFund is a decentralized platform connecting students and donors. Donations are transparent and on-chain, rewarding students with NFT badges for achievements.</p>
            <p className="scroll-indicator">Scroll to continue learning⬇️</p>
          </div>
        </section>

        <section className="section">
          <div className="content fade-in">
            <h1>For Students</h1>
            <p>Create your profile, set funding goals, and showcase your achievements. Receive direct support from donors worldwide and earn NFT badges for your progress.</p>
            <p className="scroll-indicator">Keep scrolling⬇️</p>
          </div>
        </section>

        <section className="section">
          <div className="content fade-in">
            <h1>For Donors</h1>
            <p>Browse student profiles, choose who to support, and make transparent on-chain donations. Track how your contributions help students achieve their educational goals.</p>
            <p className="scroll-indicator">Almost done⬇️</p>
          </div>
        </section>

        <section className="section">
          <div className="content fade-in">
            <h1>Get Started</h1>
            <p>Join EduFund today and be part of the transparent education revolution. Whether you're a student seeking support or a donor wanting to make an impact.</p>
            <div className="hero-buttons" style={{ justifyContent: 'center', marginTop: '30px' }}>
              <a 
                href="/signupPage" 
                className="btn-primary"
              >
                🚀 Join Now
              </a>
              <a 
                href="/students" 
                className="btn-outline"
              >
                👀 Explore Students
              </a>
            </div>
          </div>
        </section>
      </div>

      <HowItWorksSection />
    </div>
  );
}