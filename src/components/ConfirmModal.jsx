import React from 'react';
import * as Icons from 'lucide-react';

const ConfirmModal = ({ isOpen, onClose, onConfirm, title, message }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content" 
        onClick={(e) => e.stopPropagation()} 
        style={{ maxWidth: '420px', borderRadius: '16px' }}
      >
        <div className="modal-header" style={{ borderBottom: 'none', padding: '1.25rem 1.5rem 0.5rem 1.5rem', background: 'white' }}>
          <h2 className="modal-title" style={{ color: '#ef4444', gap: '0.6rem' }}>
            <Icons.AlertTriangle size={22} strokeWidth={2.2} />
            <span>{title}</span>
          </h2>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
            <Icons.X size={20} />
          </button>
        </div>

        <div className="modal-body" style={{ padding: '0.5rem 1.5rem 1.5rem 1.5rem' }}>
          <p style={{ fontSize: '0.9rem', color: '#4b5563', lineHeight: '1.6', margin: 0 }}>
            {message}
          </p>
        </div>

        <div className="modal-footer" style={{ borderTop: 'none', background: 'white', padding: '0.75rem 1.5rem 1.25rem 1.5rem', gap: '0.75rem' }}>
          <button 
            type="button" 
            className="btn btn-secondary" 
            onClick={onClose}
            style={{ borderRadius: '8px', padding: '0.6rem 1.25rem' }}
          >
            Batal
          </button>
          <button 
            type="button" 
            className="btn btn-primary" 
            onClick={() => {
              onConfirm();
              onClose();
            }}
            style={{ 
              borderRadius: '8px', 
              padding: '0.6rem 1.25rem',
              background: '#ef4444',
              borderColor: '#ef4444',
              boxShadow: '0 4px 12px rgba(239, 68, 68, 0.15)'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.background = '#dc2626';
              e.currentTarget.style.borderColor = '#dc2626';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = '#ef4444';
              e.currentTarget.style.borderColor = '#ef4444';
            }}
          >
            Ya, Hapus
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;
