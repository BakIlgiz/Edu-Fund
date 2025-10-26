'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useAccount, useBalance, useDisconnect } from 'wagmi';
import { LogoutButton } from '../../components/LogoutButton';
import { UserEmail } from '../../components/UserEmail';
import { StudentProfileButton } from '../../components/StudentProfileButton';

interface StudentProfile {
  name: string;
  nationality: string;
  university: string;
  description: string;
  fundingGoal: string;
  major: string;
  achievements: string;
  email: string;
  phone: string;
  socialLinks: string;
  skills: string;
}

export default function StudentProfilePage() {
  const { user } = useAuth();
  const router = useRouter();
  const { address, isConnected } = useAccount();
  const { data: balance } = useBalance({ address });
  const { disconnect } = useDisconnect();
  
  const [formData, setFormData] = useState<StudentProfile>({
    name: '',
    nationality: '',
    university: '',
    description: '',
    fundingGoal: '',
    major: '',
    achievements: '',
    email: '',
    phone: '',
    socialLinks: '',
    skills: ''
  });
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (user) {
      const storedStudents = JSON.parse(localStorage.getItem('edufund_students') || '[]');
      const currentStudent = storedStudents.find((s: any) => s.email === user.email);
      
      if (currentStudent) {
        setFormData({
          name: currentStudent.name || '',
          nationality: currentStudent.nationality || '',
          university: currentStudent.university || '',
          description: currentStudent.description || '',
          fundingGoal: currentStudent.fundingGoal?.toString() || '',
          major: currentStudent.major || '',
          achievements: currentStudent.achievements || '',
          email: currentStudent.email || user.email,
          phone: currentStudent.phone || '',
          socialLinks: currentStudent.socialLinks || '',
          skills: currentStudent.skills || ''
        });
        setIsEditing(true);
      } else {
        setFormData(prev => ({
          ...prev,
          email: user.email
        }));
        setIsEditing(false);
      }
    }
  }, [user]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const studentData = {
      id: user?.id || Math.random().toString(36).substr(2, 9),
      name: formData.name,
      nationality: formData.nationality,
      university: formData.university,
      rating: 4.5,
      description: formData.description,
      fundingGoal: parseFloat(formData.fundingGoal) || 0,
      currentFunding: 0,
      major: formData.major,
      achievements: formData.achievements,
      email: formData.email,
      phone: formData.phone,
      socialLinks: formData.socialLinks,
      skills: formData.skills,
      updatedAt: new Date().toISOString()
    };

    const existingStudents = JSON.parse(localStorage.getItem('edufund_students') || '[]');
    
    const existingIndex = existingStudents.findIndex((s: any) => s.email === user?.email);
    
    if (existingIndex >= 0) {
      existingStudents[existingIndex] = studentData;
    } else {
      existingStudents.push(studentData);
    }
    
    localStorage.setItem('edufund_students', JSON.stringify(existingStudents));

    alert(isEditing ? 'Profile updated successfully!' : 'Profile created successfully!');
    router.push('/students');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (!user || user.role !== 'student') {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="navbar">
          <div className="logo"><a href="/">EduFund</a></div>
          <nav style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <a href="/" className="nav-link">Home</a>
            <a href="/how-it-works" className="nav-link">How it Works</a>
            <a href="/students" className="nav-link">Students</a>
            
            {user ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <UserEmail />
                {user.role === 'student' && <StudentProfileButton />}
                <LogoutButton />
              </div>
            ) : (
              <a 
                href="/loginPage" 
                className="nav-link"
                style={{
                  background: 'linear-gradient(135deg, #4f46e5, #6366f1)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '10px',
                  padding: '10px 20px',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  textDecoration: 'none',
                  boxShadow: '0 4px 12px rgba(79, 70, 229, 0.3)'
                }}
              >
                🔑 Log In
              </a>
            )}

            {isConnected && address ? (
              <div className="dropdown dropdown-end">
                <div 
                  tabIndex={0} 
                  role="button" 
                  className="wallet-address-btn"
                  style={{
                    background: 'linear-gradient(135deg, #4f46e5, #6366f1)',
                    color: 'white',
                    borderRadius: '10px',
                    padding: '8px 16px',
                    fontSize: '14px',
                    fontWeight: '600',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    boxShadow: '0 4px 12px rgba(79, 70, 229, 0.3)',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <span>🟢</span>
                  {address.slice(0, 6)}...{address.slice(-4)}
                </div>
                <ul 
                  tabIndex={0} 
                  className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow"
                  style={{ 
                    background: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '12px',
                    boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)'
                  }}
                >
                  <li>
                    <button 
                      onClick={() => navigator.clipboard.writeText(address)}
                      style={{ 
                        padding: '10px 12px',
                        borderRadius: '8px',
                        fontSize: '14px',
                        transition: 'all 0.2s ease'
                      }}
                    >
                      📋 Copy Address
                    </button>
                  </li>
                  <li>
                    <a 
                      href={`https://etherscan.io/address/${address}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ 
                        padding: '10px 12px',
                        borderRadius: '8px',
                        fontSize: '14px',
                        transition: 'all 0.2s ease'
                      }}
                    >
                      🔍 View on Explorer
                    </a>
                  </li>
                  <li>
                    <button 
                      onClick={() => disconnect()}
                      style={{ 
                        color: '#ef4444',
                        padding: '10px 12px',
                        borderRadius: '8px',
                        fontSize: '14px',
                        transition: 'all 0.2s ease'
                      }}
                    >
                      🚪 Disconnect
                    </button>
                  </li>
                </ul>
              </div>
            ) : (
              <a 
                href="/" 
                className="connect-wallet-btn"
                style={{
                  background: 'linear-gradient(135deg, #4f46e5, #6366f1)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '10px',
                  padding: '10px 20px',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  textDecoration: 'none',
                  boxShadow: '0 4px 12px rgba(79, 70, 229, 0.3)'
                }}
              >
                🔗 Connect Wallet
              </a>
            )}
          </nav>
        </header>

        <div className="login-container">
          <div className="login-card">
            <h1>Access Denied</h1>
            <p>This page is for students only.</p>
            <button 
              onClick={() => router.push('/')}
              className="btn-primary full-width mt-4"
            >
              Return to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="navbar">
        <div className="logo"><a href="/">EduFund</a></div>
        <nav style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <a href="/" className="nav-link">Home</a>
          <a href="/students" className="nav-link">Students</a>
          <a href="/how-it-works" className="nav-link">How it Works</a>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <UserEmail />
            <StudentProfileButton />
            <LogoutButton />
          </div>

          {isConnected && address && balance && (
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '16px',
              background: 'linear-gradient(135deg, #f8faff, #e0e7ff)',
              padding: '8px 16px',
              borderRadius: '10px',
              border: '2px solid #c7d2fe',
              boxShadow: '0 4px 12px rgba(79, 70, 229, 0.1)'
            }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ 
                  fontSize: '12px', 
                  fontWeight: '600', 
                  color: '#4f46e5',
                  marginBottom: '2px'
                }}>
                  BALANCE
                </div>
                <div style={{ 
                  fontSize: '14px', 
                  fontWeight: '700', 
                  color: '#4f46e5'
                }}>
                  {parseFloat(balance.formatted).toFixed(4)} ETH
                </div>
              </div>
            </div>
          )}

          {isConnected && address ? (
            <div className="dropdown dropdown-end">
              <div 
                tabIndex={0} 
                role="button" 
                className="wallet-address-btn"
                style={{
                  background: 'linear-gradient(135deg, #4f46e5, #6366f1)',
                  color: 'white',
                  borderRadius: '10px',
                  padding: '8px 16px',
                  fontSize: '14px',
                  fontWeight: '600',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  boxShadow: '0 4px 12px rgba(79, 70, 229, 0.3)',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
              >
                <span>🟢</span>
                {address.slice(0, 6)}...{address.slice(-4)}
              </div>
              <ul 
                tabIndex={0} 
                className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow"
                style={{ 
                  background: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '12px',
                  boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)'
                }}
              >
                <li>
                  <button 
                    onClick={() => navigator.clipboard.writeText(address)}
                    style={{ 
                      padding: '10px 12px',
                      borderRadius: '8px',
                      fontSize: '14px',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    📋 Copy Address
                  </button>
                </li>
                <li>
                  <a 
                    href={`https://etherscan.io/address/${address}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ 
                      padding: '10px 12px',
                      borderRadius: '8px',
                      fontSize: '14px',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    🔍 View on Explorer
                  </a>
                </li>
                <li>
                  <button 
                    onClick={() => disconnect()}
                    style={{ 
                      color: '#ef4444',
                      padding: '10px 12px',
                      borderRadius: '8px',
                      fontSize: '14px',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    🚪 Disconnect
                  </button>
                </li>
              </ul>
            </div>
          ) : (
            <a 
              href="/" 
              className="connect-wallet-btn"
              style={{
                background: 'linear-gradient(135deg, #4f46e5, #6366f1)',
                color: 'white',
                border: 'none',
                borderRadius: '10px',
                padding: '10px 20px',
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                textDecoration: 'none',
                boxShadow: '0 4px 12px rgba(79, 70, 229, 0.3)'
              }}
            >
              🔗 Connect Wallet
            </a>
          )}
        </nav>
      </header>

      <div className="login-container">
        <div className="login-card" style={{ maxWidth: '900px', width: '90vw' }}>
          <h1>{isEditing ? 'Update Your Profile' : 'Create Your Student Profile'}</h1>
          <p>{isEditing ? 'Edit your information and attract more supporters' : 'Showcase your journey and attract supporters from around the world'}</p>

          {isConnected && address && balance && (
            <div style={{ 
              // display: 'flex', 
              // alignItems: 'center', 
              // justifyContent: 'center',
              // gap: '16px',
              // background: 'linear-gradient(135deg, #f8faff, #e0e7ff)',
              // padding: '12px 20px',
              // borderRadius: '12px',
              // border: '2px solid #c7d2fe',
              // boxShadow: '0 4px 12px rgba(79, 70, 229, 0.1)',
              // marginBottom: '24px'
            }}>
              {/* <div style={{ textAlign: 'center' }}>
                <div style={{ 
                  fontSize: '14px', 
                  fontWeight: '600', 
                  color: '#4f46e5',
                  marginBottom: '4px'
                }}>
                  YOUR WALLET BALANCE
                </div>
                <div style={{ 
                  fontSize: '18px', 
                  fontWeight: '700', 
                  color: '#4f46e5'
                }}>
                  {parseFloat(balance.formatted).toFixed(4)} ETH
                </div>
              </div>
              
              <div style={{ width: '1px', height: '30px', background: '#c7d2fe' }}></div> */}
              
              {/* <a 
                href="/" 
                style={{ 
                  fontSize: '14px', 
                  padding: '8px 16px',
                  background: 'linear-gradient(135deg, #4f46e5, #6366f1)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  textDecoration: 'none',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 4px 12px rgba(79, 70, 229, 0.3)'
                }}
              >
                💰 Get Test ETH
              </a> */}
            </div>
          )}

          <form onSubmit={handleSubmit} className="login-form">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="form-group">
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name *
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="Enter your full name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="nationality" className="block text-sm font-medium text-gray-700 mb-2">
                  Nationality *
                </label>
                <input
                  id="nationality"
                  name="nationality"
                  type="text"
                  value={formData.nationality}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="Your country"
                />
              </div>

              <div className="form-group">
                <label htmlFor="university" className="block text-sm font-medium text-gray-700 mb-2">
                  University/School *
                </label>
                <input
                  id="university"
                  name="university"
                  type="text"
                  value={formData.university}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="Your educational institution"
                />
              </div>

              <div className="form-group">
                <label htmlFor="major" className="block text-sm font-medium text-gray-700 mb-2">
                  Major/Field of Study *
                </label>
                <input
                  id="major"
                  name="major"
                  type="text"
                  value={formData.major}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="Your field of study"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Contact Email *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="Your contact email"
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="Your phone number"
                />
              </div>

              <div className="form-group md:col-span-2">
                <label htmlFor="skills" className="block text-sm font-medium text-gray-700 mb-2">
                  Skills & Expertise
                </label>
                <input
                  id="skills"
                  name="skills"
                  type="text"
                  value={formData.skills}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="e.g., Programming, Design, Research, etc."
                />
              </div>

              <div className="form-group">
                <label htmlFor="fundingGoal" className="block text-sm font-medium text-gray-700 mb-2">
                  Funding Goal (ETH) *
                </label>
                <input
                  id="fundingGoal"
                  name="fundingGoal"
                  type="number"
                  step="0.01"
                  value={formData.fundingGoal}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="e.g., 2.5"
                />
              </div>

              <div className="form-group">
                <label htmlFor="socialLinks" className="block text-sm font-medium text-gray-700 mb-2">
                  Social Links
                </label>
                <input
                  id="socialLinks"
                  name="socialLinks"
                  type="text"
                  value={formData.socialLinks}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="LinkedIn, GitHub, Portfolio, etc."
                />
              </div>

              <div className="form-group md:col-span-2">
                <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                  Your Story & Goals *
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="Tell your story, your goals, and how the funding will help you..."
                />
              </div>

              <div className="form-group md:col-span-2">
                <label htmlFor="achievements" className="block text-sm font-medium text-gray-700 mb-2">
                  Achievements & Projects
                </label>
                <textarea
                  id="achievements"
                  name="achievements"
                  value={formData.achievements}
                  onChange={handleChange}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="List your achievements, projects, awards, etc."
                />
              </div>
            </div>

            <div className="flex justify-end space-x-4 pt-6">
              <button
                type="button"
                onClick={() => router.push('/students')}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
              >
                {isEditing ? '💾 Update Profile' : '🚀 Publish Profile'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}