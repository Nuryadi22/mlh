import React, { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';

const AVAILABLE_ICONS = [
  'Database', 'Users', 'User', 'Lock', 'GraduationCap', 'Server', 'Search', 
  'FileCheck', 'Laptop', 'FileText', 'FileSpreadsheet', 'Calculator', 'Wallet', 
  'CreditCard', 'Coins', 'BookOpen', 'Award', 'Compass', 'Target', 'Globe', 
  'ShieldCheck', 'Tv', 'Youtube', 'Video', 'Link', 'HelpCircle'
];

const AdminModal = ({ isOpen, onClose, categories, onSaveLink, editingLink, onSaveCategory }) => {
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [logoUrl, setLogoUrl] = useState('');
  const [icon, setIcon] = useState('Link');
  const [description, setDescription] = useState('');
  const [accounts, setAccounts] = useState([]);
  
  // Custom Category State
  const [showNewCategoryFields, setShowNewCategoryFields] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategoryIcon, setNewCategoryIcon] = useState('Link');
  const [newCategoryColor, setNewCategoryColor] = useState('#0b8a5a');

  const handleAddAccount = () => {
    setAccounts(prev => [...prev, { pengguna: '', username: '', password: '' }]);
  };

  const handleRemoveAccount = (index) => {
    setAccounts(prev => prev.filter((_, idx) => idx !== index));
  };

  const handleAccountChange = (index, field, value) => {
    setAccounts(prev => prev.map((acc, idx) => idx === index ? { ...acc, [field]: value } : acc));
  };

  // Load editing link data if present
  useEffect(() => {
    if (editingLink) {
      setTitle(editingLink.title || '');
      setUrl(editingLink.url || '');
      setCategoryId(editingLink.categoryId || '');
      setLogoUrl(editingLink.logoUrl || '');
      setIcon(editingLink.icon || 'Link');
      setDescription(editingLink.description || '');
      setAccounts(editingLink.accounts || []);
      setShowNewCategoryFields(false);
    } else {
      resetForm();
    }
  }, [editingLink, isOpen]);

  const resetForm = () => {
    setTitle('');
    setUrl('');
    setCategoryId(categories.length > 1 ? categories[1].id : ''); // Default to first actual category (index 0 is 'all')
    setLogoUrl('');
    setIcon('Link');
    setDescription('');
    setAccounts([]);
    setShowNewCategoryFields(false);
    setNewCategoryName('');
    setNewCategoryIcon('Link');
    setNewCategoryColor('#0b8a5a');
  };

  const handleCategoryChange = (e) => {
    const val = e.target.value;
    setCategoryId(val);
    if (val === 'NEW_CATEGORY') {
      setShowNewCategoryFields(true);
    } else {
      setShowNewCategoryFields(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !url.trim()) {
      alert('Judul dan URL harus diisi!');
      return;
    }

    // Basic URL validation
    let formattedUrl = url.trim();
    if (!/^https?:\/\//i.test(formattedUrl)) {
      formattedUrl = 'https://' + formattedUrl;
    }

    let finalCategoryId = categoryId;

    // Handle new category creation
    if (categoryId === 'NEW_CATEGORY') {
      if (!newCategoryName.trim()) {
        alert('Nama kategori baru harus diisi!');
        return;
      }

      const newCatId = newCategoryName.trim().toLowerCase().replace(/\s+/g, '-');
      const categoryData = {
        id: newCatId,
        name: newCategoryName.trim(),
        icon: newCategoryIcon,
        color: newCategoryColor
      };

      onSaveCategory(categoryData);
      finalCategoryId = newCatId;
    }

    const filteredAccounts = accounts.filter(acc => acc.pengguna.trim() || acc.username.trim() || acc.password.trim());

    const linkData = {
      title: title.trim(),
      url: formattedUrl,
      categoryId: finalCategoryId,
      logoUrl: logoUrl.trim(),
      icon: icon,
      description: description.trim(),
      accounts: filteredAccounts
    };

    if (editingLink) {
      linkData.id = editingLink.id;
    }

    onSaveLink(linkData);
    resetForm();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">
            {editingLink ? <Icons.Edit3 size={20} /> : <Icons.PlusCircle size={20} />}
            <span>{editingLink ? 'Edit Tautan Aplikasi' : 'Tambah Tautan Baru'}</span>
          </h2>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
            <Icons.X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-group">
              <label className="form-label">Nama Aplikasi / Tautan</label>
              <input 
                type="text" 
                className="form-input" 
                placeholder="Contoh: EMIS 4.0, Rapor Digital"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">URL Website</label>
              <input 
                type="text" 
                className="form-input" 
                placeholder="Contoh: emis.kemenag.go.id"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Kategori Aplikasi</label>
              <select 
                className="form-input" 
                value={categoryId} 
                onChange={handleCategoryChange}
              >
                {categories.filter(c => c.id !== 'all').map((cat) => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
                <option value="NEW_CATEGORY">+ Buat Kategori Baru...</option>
              </select>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">URL Gambar Logo Kustom (Opsional)</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="Contoh: https://site.com/logo.png"
                  value={logoUrl}
                  onChange={(e) => setLogoUrl(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Ikon Lucide (Fallback)</label>
                <select 
                  className="form-input" 
                  value={icon}
                  onChange={(e) => setIcon(e.target.value)}
                >
                  {AVAILABLE_ICONS.map((ico) => (
                    <option key={ico} value={ico}>{ico}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Custom Category Creation subform */}
            {showNewCategoryFields && (
              <fieldset style={{ border: '1px dashed var(--primary)', padding: '1rem', borderRadius: '8px', marginBottom: '1.25rem', background: 'var(--primary-light)' }}>
                <legend style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--primary)', padding: '0 0.5rem' }}>Informasi Kategori Baru</legend>
                
                <div className="form-group">
                  <label className="form-label">Nama Kategori</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    placeholder="Contoh: LAYANAN PUBLIK"
                    value={newCategoryName}
                    onChange={(e) => setNewCategoryName(e.target.value)}
                    required={categoryId === 'NEW_CATEGORY'}
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Pilih Ikon Kategori</label>
                    <select 
                      className="form-input" 
                      value={newCategoryIcon}
                      onChange={(e) => setNewCategoryIcon(e.target.value)}
                    >
                      {AVAILABLE_ICONS.map((ico) => (
                        <option key={ico} value={ico}>{ico}</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Warna Kategori (Hex)</label>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <input 
                        type="color" 
                        value={newCategoryColor} 
                        onChange={(e) => setNewCategoryColor(e.target.value)}
                        style={{ width: '40px', height: '40px', padding: '0', border: '1px solid #ccc', borderRadius: '4px', cursor: 'pointer' }}
                      />
                      <input 
                        type="text" 
                        className="form-input" 
                        value={newCategoryColor}
                        onChange={(e) => setNewCategoryColor(e.target.value)}
                        placeholder="#4f46e5"
                        style={{ flex: 1 }}
                      />
                    </div>
                  </div>
                </div>
              </fieldset>
            )}

            {/* Account Management List */}
            <div className="form-group" style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.25rem', marginTop: '1.25rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                <label className="form-label" style={{ margin: 0, fontSize: '0.9rem', color: 'var(--primary)' }}>
                  Daftar Akun Pengguna (Opsional)
                </label>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleAddAccount}
                  style={{ padding: '0.35rem 0.75rem', fontSize: '0.75rem', borderRadius: '6px', display: 'flex', alignItems: 'center', gap: '0.25rem' }}
                >
                  <Icons.Plus size={12} />
                  <span>Tambah Akun</span>
                </button>
              </div>

              {accounts.length > 0 ? (
                <div className="admin-accounts-list" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '180px', overflowY: 'auto', paddingRight: '0.25rem', marginBottom: '1rem' }}>
                  {accounts.map((acc, index) => (
                    <div key={index} className="admin-account-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr auto', gap: '0.4rem', alignItems: 'center', background: '#f8fafc', padding: '0.5rem', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="Pengguna"
                        value={acc.pengguna}
                        onChange={(e) => handleAccountChange(index, 'pengguna', e.target.value)}
                        style={{ padding: '0.4rem 0.6rem', fontSize: '0.8rem' }}
                        required
                      />
                      <input
                        type="text"
                        className="form-input"
                        placeholder="Username"
                        value={acc.username}
                        onChange={(e) => handleAccountChange(index, 'username', e.target.value)}
                        style={{ padding: '0.4rem 0.6rem', fontSize: '0.8rem' }}
                        required
                      />
                      <input
                        type="text"
                        className="form-input"
                        placeholder="Password"
                        value={acc.password}
                        onChange={(e) => handleAccountChange(index, 'password', e.target.value)}
                        style={{ padding: '0.4rem 0.6rem', fontSize: '0.8rem' }}
                        required
                      />
                      <button
                        type="button"
                        className="portal-row-btn delete"
                        onClick={() => handleRemoveAccount(index)}
                        title="Hapus Akun"
                        style={{ padding: '4px', color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer' }}
                      >
                        <Icons.Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '1rem', background: '#f8fafc', borderRadius: '8px', border: '1px dashed #cbd5e1', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                  Belum ada akun akses yang ditambahkan. Klik tombol di atas untuk menambah akun baru.
                </div>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Deskripsi Singkat (Opsional)</label>
              <textarea 
                className="form-input" 
                rows="3" 
                placeholder="Deskripsikan fungsi aplikasi ini secara singkat untuk memudahkan pengguna."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                style={{ resize: 'vertical' }}
              />
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Batal
            </button>
            <button type="submit" className="btn btn-primary">
              Simpan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminModal;
