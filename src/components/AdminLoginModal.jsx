import React, { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';

const AdminLoginModal = ({ isOpen, onClose, onSuccess, onToast }) => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Reset inputs when modal state changes
  useEffect(() => {
    setPassword('');
    setShowPassword(false);
    setErrorMsg('');
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password === 'Abditam@22') {
      onSuccess();
    } else {
      setErrorMsg('Kata sandi salah!');
      onToast('Gagal mengaktifkan Mode Admin. Kata sandi salah!', 'error');
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '400px' }}>
        
        {/* Modal Header */}
        <div className="modal-header">
          <h2 className="modal-title">
            <Icons.ShieldAlert size={20} style={{ color: 'var(--primary)' }} />
            <span>Aktivasi Mode Admin</span>
          </h2>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
            <Icons.X size={20} />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit}>
          <div className="modal-body" style={{ padding: '1.5rem' }}>
            <div style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
              <div className="security-icon-circle" style={{ width: '48px', height: '48px', margin: '0 auto 0.75rem auto' }}>
                <Icons.Lock size={22} />
              </div>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-medium)', lineHeight: 1.4 }}>
                Masukkan kata sandi lembaga untuk mengaktifkan fitur penambahan, penyuntingan data, serta membuka sensor password akun.
              </p>
            </div>

            <div className="form-group" style={{ marginBottom: '0.5rem' }}>
              <label className="form-label">Kata Sandi Admin</label>
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="form-input"
                  placeholder="Ketik kata sandi..."
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setErrorMsg('');
                  }}
                  autoFocus
                  required
                  style={{ paddingRight: '2.5rem' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: 'absolute',
                    right: '10px',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: 'var(--text-muted)',
                    display: 'flex',
                    alignItems: 'center',
                    padding: '4px',
                    borderRadius: '4px'
                  }}
                  title={showPassword ? "Sembunyikan Sandi" : "Tampilkan Sandi"}
                >
                  {showPassword ? <Icons.EyeOff size={16} /> : <Icons.Eye size={16} />}
                </button>
              </div>
              
              {errorMsg && (
                <span className="security-error-msg" style={{ marginTop: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'flex-start', gap: '0.25rem', color: '#ef4444', fontSize: '0.75rem', fontWeight: 600 }}>
                  <Icons.AlertCircle size={12} />
                  <span>{errorMsg}</span>
                </span>
              )}
            </div>
          </div>

          {/* Modal Footer */}
          <div className="modal-footer" style={{ padding: '1rem 1.5rem' }}>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Batal
            </button>
            <button type="submit" className="btn btn-primary">
              Aktifkan
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};

export default AdminLoginModal;
