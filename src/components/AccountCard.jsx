import React, { useState } from 'react';
import * as Icons from 'lucide-react';

const AccountCard = ({ acc, idx, categoryColor, adminMode, onToast }) => {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [copiedKey, setCopiedKey] = useState(null); // 'user-idx' or 'pass-idx'

  const handleCopy = async (text, label, id) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(id);
      onToast(`Berhasil menyalin ${label}!`, 'success');
      setTimeout(() => setCopiedKey(null), 2000);
    } catch (err) {
      onToast(`Gagal menyalin ${label}!`, 'error');
    }
  };

  const handleShowClick = () => {
    if (!adminMode) {
      onToast('Akses Terbatas: Silakan masuk ke Mode Admin terlebih dahulu!', 'warning');
      return;
    }
    setIsUnlocked(!isUnlocked);
  };

  const usernameId = `user-${idx}`;
  const passwordId = `pass-${idx}`;

  return (
    <div 
      className="account-item-card" 
      style={{ 
        borderLeft: `4px solid ${categoryColor || 'var(--primary)'}`,
        background: '#f8fafc',
        padding: '0.85rem 1rem',
        borderRadius: '8px',
        margin: '0.5rem 0',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
        border: '1px solid #e2e8f0',
        borderLeftWidth: '4px',
        borderLeftColor: categoryColor || 'var(--primary)',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        animation: 'fadeInUp 0.3s ease-out'
      }}
    >
      {/* Account Label Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f1f5f9', paddingBottom: '0.35rem' }}>
        <span style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <Icons.User size={13} style={{ color: categoryColor || 'var(--primary)' }} />
          {acc.pengguna || `Akun #${idx + 1}`}
        </span>
        <span style={{ fontSize: '0.65rem', fontWeight: 700, color: 'var(--text-muted)', background: '#e2e8f0', padding: '0.1rem 0.4rem', borderRadius: '4px' }}>
          #{idx + 1}
        </span>
      </div>
      
      {/* Account Credentials Fields */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
        {/* Username field */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#ffffff', padding: '0.4rem 0.6rem', borderRadius: '6px', border: '1px solid #f1f5f9' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 700 }}>USER</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span className="credential-text" style={{ maxWidth: '180px', background: 'none', border: 'none', padding: 0 }} title={acc.username}>
              {acc.username}
            </span>
            <button
              className={`credential-copy-btn ${copiedKey === usernameId ? 'copied' : ''}`}
              onClick={() => handleCopy(acc.username, 'Username', usernameId)}
              style={{ padding: '3px', borderRadius: '4px' }}
              title="Salin Username"
            >
              {copiedKey === usernameId ? <Icons.Check size={11} /> : <Icons.Copy size={11} />}
            </button>
          </div>
        </div>

        {/* Password field */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#ffffff', padding: '0.4rem 0.6rem', borderRadius: '6px', border: '1px solid #f1f5f9' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 700 }}>PASS</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span className={`credential-text password-field ${!isUnlocked ? 'masked' : ''}`} style={{ maxWidth: '180px', background: 'none', border: 'none', padding: 0 }}>
              {isUnlocked ? acc.password : '••••••••'}
            </span>
            <div style={{ display: 'flex', gap: '0.25rem', alignItems: 'center' }}>
              {isUnlocked && (
                <button
                  className={`credential-copy-btn ${copiedKey === passwordId ? 'copied' : ''}`}
                  onClick={() => handleCopy(acc.password, 'Password', passwordId)}
                  style={{ padding: '3px', borderRadius: '4px' }}
                  title="Salin Password"
                >
                  {copiedKey === passwordId ? <Icons.Check size={11} /> : <Icons.Copy size={11} />}
                </button>
              )}
              <button
                className={`portal-row-btn show-pass-btn ${isUnlocked ? 'unlocked' : ''} ${!adminMode ? 'locked-guest' : ''}`}
                onClick={handleShowClick}
                style={{ 
                  padding: '4px', 
                  background: 'none', 
                  border: 'none', 
                  display: 'flex', 
                  alignItems: 'center',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
                title={!adminMode ? "Mode Admin Diperlukan" : (isUnlocked ? "Sembunyikan Password" : "Lihat Password")}
              >
                {!adminMode ? (
                  <Icons.Lock size={12} style={{ color: 'var(--text-muted)' }} />
                ) : isUnlocked ? (
                  <Icons.EyeOff size={12} style={{ color: 'var(--text-medium)' }} />
                ) : (
                  <Icons.Eye size={12} style={{ color: categoryColor || 'var(--primary)' }} />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountCard;
