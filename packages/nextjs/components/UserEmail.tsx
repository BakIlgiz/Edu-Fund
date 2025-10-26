'use client';

import { useAuth } from '../contexts/AuthContext';

export function UserEmail() {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div
      className="user-email"
      style={{
        background: 'linear-gradient(135deg, #10b981, #059669)',
        color: 'white',
        borderRadius: '10px',
        padding: '8px 16px',
        fontSize: '14px',
        fontWeight: '600',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)'
      }}
    >
      <span>👤</span>
      {user.email}
    </div>
  );
}