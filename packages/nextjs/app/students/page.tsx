'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useAccount, useDisconnect, useBalance } from 'wagmi';
import { LogoutButton } from '../../components/LogoutButton';
import { UserEmail } from '../../components/UserEmail';
import { StudentProfileButton } from '../../components/StudentProfileButton';

interface Student {
  id: string;
  name: string;
  nationality: string;
  university: string;
  rating: number;
  description: string;
  fundingGoal: number;
  currentFunding: number;
  image?: string;
  major: string;
  achievements?: string;
  email?: string;
  phone?: string;
  socialLinks?: string;
  skills?: string;
}

const demoStudents: Student[] = [
  {
    id: '1',
    name: 'Isaev Kurban',
    nationality: 'Kyrgyzstan',
    university: 'Jayil Baatyr Maarif high school',
    rating: 5.0,
    description: 'Self-study student aiming to get high score in SAT and IELTS. Need support to buy these tests, and apply to abroad.',
    fundingGoal: 0.12,
    currentFunding: 0.1,
    major: 'Self-study',
    email: 'kurban@edufund.com',
    skills: 'Mathematics, English, Programming',
    achievements: 'School Olympiad winner in Mathematics'
  },
  {
    id: '2',
    name: 'Baktybekov Ilgiz',
    nationality: 'Kyrgyzstan',
    university: 'Jayil Baatyr Maarif high school',
    rating: 4.9,
    description: 'High school student focused on his teammate project. Developing alone with his teammate.',
    fundingGoal: 4.0,
    currentFunding: 2.25,
    major: 'Eth Bishkek Hackaton project',
    email: 'ilgiz@edufund.com',
    skills: 'Web Development, Blockchain, Team Leadership',
    achievements: 'Hackathon participant, Project development'
  },
  {
    id: '3',
    name: 'Yuki Tanaka',
    nationality: 'Japan',
    university: 'University of Tokyo',
    rating: 4.9,
    description: 'Engineering student focused on renewable energy solutions. Developing a new solar panel technology that could revolutionize clean energy production.',
    fundingGoal: 5.0,
    currentFunding: 3.6,
    major: 'Electrical Engineering',
    email: 'yuki.tanaka@example.com',
    skills: 'Electrical Engineering, Research, Renewable Energy',
    achievements: 'Published research paper on solar efficiency'
  },
  {
    id: '4',
    name: 'Maria Santos',
    nationality: 'Brazil',
    university: 'University of São Paulo',
    rating: 4.7,
    description: 'Environmental science student researching Amazon rainforest conservation. Seeking support for field research and sustainable development projects.',
    fundingGoal: 3.0,
    currentFunding: 1.8,
    major: 'Environmental Science',
    email: 'maria.santos@example.com',
    skills: 'Environmental Research, Data Analysis, Conservation',
    achievements: 'Field research in Amazon, Conservation projects'
  }
];

export default function StudentsPage() {
  const { user } = useAuth();
  const { address, isConnected } = useAccount();
  const { disconnect } = useDisconnect();
  const { data: balance } = useBalance({ address });
  const [students, setStudents] = useState<Student[]>(demoStudents);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  useEffect(() => {
    const storedStudents = JSON.parse(localStorage.getItem('edufund_students') || '[]');
    if (storedStudents.length > 0) {
      setStudents([...demoStudents, ...storedStudents]);
    }
  }, []);

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.university.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.major.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCountry = selectedCountry === '' || student.nationality === selectedCountry;
    return matchesSearch && matchesCountry;
  });

  const countries = [...new Set(students.map(student => student.nationality))];

  const openStudentModal = (student: Student) => {
    setSelectedStudent(student);
  };

  const closeStudentModal = () => {
    setSelectedStudent(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="navbar">
        <div className="logo"><a href="/">EduFund</a></div>
        <nav className="nav-container">
          <a href="/" className="nav-link">Home</a>
          <a href="/how-it-works" className="nav-link">How it Works</a>
          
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

      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="page-title">Explore Students</h1>
          <p className="page-subtitle">
            Discover talented students from around the world and support their educational journey through transparent blockchain donations
          </p>

          {user && user.role === 'donator' && isConnected && balance && (
            <div className="donator-balance-container">
              <div className="donator-balance">
                <div className="donator-balance-info">
                  <div className="donator-balance-label">YOUR DONATION BALANCE</div>
                  <div className="donator-balance-amount">{parseFloat(balance.formatted).toFixed(4)} ETH</div>
                </div>
                <div className="balance-divider"></div>
                <a href="/" className="get-eth-btn">
                  💰 Get Test ETH
                </a>
              </div>
            </div>
          )}

          <div className="search-container">
            <div className="search-grid">
              <div>
                <label htmlFor="search" className="search-label">
                  🔍 Search Students
                </label>
                <input
                  id="search"
                  type="text"
                  placeholder="Search by name, university, or major..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                />
              </div>
              <div>
                <label htmlFor="country" className="search-label">
                  🌍 Filter by Country
                </label>
                <select
                  id="country"
                  value={selectedCountry}
                  onChange={(e) => setSelectedCountry(e.target.value)}
                  className="search-input"
                >
                  <option value="">All Countries</option>
                  {countries.map(country => (
                    <option key={country} value={country}>{country}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {filteredStudents.length === 0 ? (
          <div className="no-students">
            <div className="no-students-icon">🔍</div>
            <h3 className="no-students-title">No students found</h3>
            <p className="no-students-text">Try adjusting your search criteria</p>
          </div>
        ) : (
          <div className="students-grid">
            {filteredStudents.map((student) => (
              <div key={student.id} className="student-card">
                <div className="student-card-content">
                  <div className="student-header">
                    <h3 className="student-name">{student.name}</h3>
                    <div className="student-rating">
                      <span>⭐ {student.rating}</span>
                    </div>
                  </div>
                  
                  <div className="student-info">
                    <div className="student-detail">
                      <span>🌍 {student.nationality}</span>
                    </div>
                    <div className="student-detail">
                      <span>🎓 {student.university}</span>
                    </div>
                    <div className="student-detail">
                      <span>📚 {student.major}</span>
                    </div>
                  </div>

                  <p className="student-description">{student.description}</p>

                  <div className="funding-section">
                    <div className="funding-header">
                      <span>Funding Progress</span>
                      <span className="funding-percent">{Math.round((student.currentFunding / student.fundingGoal) * 100)}%</span>
                    </div>
                    <div className="progress-bar">
                      <div 
                        className="progress-fill"
                        style={{ width: `${(student.currentFunding / student.fundingGoal) * 100}%` }}
                      ></div>
                    </div>
                    <div className="funding-amounts">
                      <span className="current-funding">{student.currentFunding} ETH</span>
                      <span className="funding-goal">{student.fundingGoal} ETH goal</span>
                    </div>
                  </div>

                  <div className="student-actions">
                    {user?.role === 'donator' && (
                      <button className="support-btn">
                        💫 Support Student
                      </button>
                    )}
                    <button 
                      onClick={() => openStudentModal(student)}
                      className="view-profile-btn"
                    >
                      👁️ View Profile
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="stats-container">
          <div className="stats-grid">
            <div className="stat">
              <div className="stat-number">{students.length}+</div>
              <div className="stat-label">Students Supported</div>
            </div>
            <div className="stat">
              <div className="stat-number">
                {students.reduce((total, student) => total + student.currentFunding, 0).toFixed(1)}+
              </div>
              <div className="stat-label">ETH Donated</div>
            </div>
            <div className="stat">
              <div className="stat-number">{countries.length}+</div>
              <div className="stat-label">Countries</div>
            </div>
          </div>
        </div>
      </div>

      {selectedStudent && (
        <div className="student-modal-overlay">
          <div className="student-modal-content">
            <div className="student-modal-header">
              <h1 className="student-modal-title">{selectedStudent.name}'s Profile</h1>
              <button onClick={closeStudentModal} className="student-modal-close">
                ✕
              </button>
            </div>

            <div className="student-info-grid">
              <div className="info-column">
                <div className="info-card">
                  <div className="info-label">Nationality</div>
                  <div className="info-value">🌍 {selectedStudent.nationality}</div>
                </div>
                <div className="info-card">
                  <div className="info-label">University</div>
                  <div className="info-value">🎓 {selectedStudent.university}</div>
                </div>
                <div className="info-card">
                  <div className="info-label">Major</div>
                  <div className="info-value">📚 {selectedStudent.major}</div>
                </div>
                {selectedStudent.email && (
                  <div className="info-card">
                    <div className="info-label">Contact Email</div>
                    <div className="info-value">📧 {selectedStudent.email}</div>
                  </div>
                )}
              </div>

              <div className="info-column">
                <div className="info-card">
                  <div className="info-label">Rating</div>
                  <div className="info-value">⭐ {selectedStudent.rating}/5.0</div>
                </div>
                <div className="info-card">
                  <div className="info-label">Funding Progress</div>
                  <div className="info-value">
                    {Math.round((selectedStudent.currentFunding / selectedStudent.fundingGoal) * 100)}%
                  </div>
                  <div className="info-label">
                    ({selectedStudent.currentFunding} ETH / {selectedStudent.fundingGoal} ETH)
                  </div>
                </div>
                {selectedStudent.skills && (
                  <div className="info-card">
                    <div className="info-label">Skills</div>
                    <div className="info-value">🛠️ {selectedStudent.skills}</div>
                  </div>
                )}
              </div>
            </div>

            <div className="modal-content-section">
              <div className="content-card">
                <div className="info-label">Story & Goals</div>
                <p className="content-text">{selectedStudent.description}</p>
              </div>

              {selectedStudent.achievements && (
                <div className="content-card">
                  <div className="info-label">Achievements</div>
                  <p className="content-text">{selectedStudent.achievements}</p>
                </div>
              )}

              {user?.role === 'donator' && (
                <div className="donate-section">
                  <button className="donate-button">
                    💫 Support {selectedStudent.name} with ETH
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <footer className="page-footer">
        <div className="footer-content">
          <p>© 2025 EduFund. Built with ❤️ at ETH Bishkek Hackathon.</p>
        </div>
      </footer>
    </div>
  );
}