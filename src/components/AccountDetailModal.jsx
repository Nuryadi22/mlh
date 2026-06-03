import React, { useEffect } from 'react';
import * as Icons from 'lucide-react';
import AccountCard from './AccountCard';

const AccountDetailModal = ({ isOpen, onClose, link, category, onToast, adminMode }) => {
  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen || !link) return null;

  const accounts = link.accounts || [];
  const catColor = category?.color || '#4f46e5';

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content account-detail-modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '480px' }}>
        
        {/* Modal Header */}
        <div className="modal-header" style={{ borderBottom: `2px solid ${catColor}` }}>
          <div className="modal-title" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '0.2rem' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 800 }}>
              <Icons.ShieldCheck size={22} style={{ color: catColor }} />
              <span>Detail Akses</span>
            </span>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-medium)', fontWeight: 500 }}>
              {link.title}
            </span>
          </div>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
            <Icons.X size={20} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="modal-body" style={{ padding: '1.25rem', position: 'relative', minHeight: '180px' }}>
          
          {/* Quick info about the link */}
          <div className="link-info-bar" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#f8fafc', padding: '0.6rem 0.85rem', borderRadius: '8px', marginBottom: '1rem', border: '1px solid #e2e8f0' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.1rem', overflow: 'hidden', paddingRight: '1rem' }}>
              <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', fontWeight: 800, color: 'var(--text-muted)', letterSpacing: '0.5px' }}>ALAMAT WEBSITE</span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-main)', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {link.url}
              </span>
            </div>
            <a 
              href={link.url} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-primary"
              style={{ 
                padding: '0.4rem 0.85rem', 
                fontSize: '0.75rem', 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.35rem', 
                borderRadius: '6px', 
                textDecoration: 'none', 
                height: 'fit-content', 
                flexShrink: 0,
                background: catColor,
                borderColor: catColor
              }}
            >
              <Icons.ExternalLink size={12} />
              <span>Buka</span>
            </a>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-muted)', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <Icons.Key size={12} style={{ color: catColor }} />
              <span>DETAIL AKSES</span>
            </div>

            {accounts.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                {accounts.map((acc, idx) => (
                  <AccountCard 
                    key={idx}
                    acc={acc}
                    idx={idx}
                    categoryColor={catColor}
                    adminMode={adminMode}
                    onToast={onToast}
                  />
                ))}
              </div>
            ) : (
              <div className="empty-accounts-state" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '1.5rem 1rem', background: '#f8fafc', borderRadius: '12px', border: '1px dashed #cbd5e1', textAlign: 'center' }}>
                <div style={{ background: '#e2e8f0', color: 'var(--text-muted)', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyItems: 'center', justifyContent: 'center', marginBottom: '0.5rem' }}>
                  <Icons.UserX size={18} />
                </div>
                <h4 style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.1rem' }}>Belum Ada Data Akun</h4>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: 0 }}>
                  Aplikasi ini belum memiliki data kredensial akses terdaftar.
                </p>
              </div>
            )}
          </div>

        </div>

        {/* Modal Footer */}
        <div className="modal-footer" style={{ padding: '0.85rem 1.25rem' }}>
          <button type="button" className="btn btn-secondary" onClick={onClose} style={{ padding: '0.4rem 1.1rem', fontSize: '0.75rem', borderRadius: '6px' }}>
            Tutup
          </button>
        </div>

      </div>
    </div>
  );
};

export default AccountDetailModal;
