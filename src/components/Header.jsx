import React from 'react';
import * as Icons from 'lucide-react';
import logoskl from '../assets/logoskl.png';

// ==========================================================================
// KONFIGURASI LOGO DAN BRAND
// ==========================================================================
// Anda dapat menyesuaikan logo Madrasah dengan mudah di bawah ini:
//
// CARA 1: Menggunakan file Gambar sendiri (PNG, JPG, SVG, dll)
// - Letakkan file gambar Anda di folder 'public' (misal: public/logo.png) lalu isi `image: '/logo.png'`
// - Atau import file gambar dari folder 'src/assets' di bagian atas file ini
//   Contoh: import logoSendiri from '../assets/logo-sekolah.png';
//   Lalu ganti `image: null` menjadi `image: logoSendiri`
//
// CARA 2: Menggunakan Icon dari Lucide-React
// - Ganti `icon` dengan nama icon Lucide yang diinginkan (misalnya: 'School', 'GraduationCap', 'BookOpen', 'Building', 'Home', dll.)
// - Kunjungi https://lucide.dev untuk melihat daftar lengkap icon yang tersedia.
//
// Catatan: Jika `image` bernilai null atau string kosong, sistem otomatis menggunakan `icon` Lucide.
const LOGO_CONFIG = {
  image: logoskl,        // Diarahkan langsung ke file yang Anda upload di assets/logoskl.png
  icon: 'School',        // Pilihan Lucide Icon jika tidak menggunakan gambar. Contoh: 'School', 'Home', 'GraduationCap'
  imageRound: false,     // Set true jika ingin gambar logo berbentuk bulat sempurna, atau false untuk rounded square
  altText: 'Logo Madrasah',
  size: 'large',
};

const Header = ({ searchQuery, setSearchQuery, totalLinks, adminMode, setAdminMode }) => {
  const [imageError, setImageError] = React.useState(false);

  // Mengambil komponen Icon secara dinamis berdasarkan konfigurasi di atas
  const LogoIcon = Icons[LOGO_CONFIG.icon] || Icons.Home;

  return (
    <header style={{ marginBottom: '1.5rem' }}>
      {/* Small top utility bar for Admin controls to keep the main branding identical to the screenshot */}
      <div className="header-top-bar">
        <button
          className={`admin-toggle-btn ${adminMode ? 'active' : ''}`}
          onClick={() => setAdminMode(!adminMode)}
          aria-label="Toggle Admin Mode"
        >
          {adminMode ? <Icons.Unlock size={14} /> : <Icons.Lock size={14} />}
          <span>{adminMode ? 'Admin Mode (Aktif)' : 'Mode Admin'}</span>
        </button>
      </div>

      <div className="app-header">
        {/* Left Side: School Logo and Title */}
        <div className="brand-container">
          <div
            className="logo-square"
            style={(LOGO_CONFIG.image && !imageError) ? {
              background: 'none',
              boxShadow: 'none',
              padding: 0,
              width: LOGO_CONFIG.size === 'large' ? '56px' : '48px',
              height: LOGO_CONFIG.size === 'large' ? '56px' : '48px'
            } : {}}
          >
            {LOGO_CONFIG.image && !imageError ? (
              <img
                src={LOGO_CONFIG.image}
                alt={LOGO_CONFIG.altText}
                onError={() => setImageError(true)}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  borderRadius: LOGO_CONFIG.imageRound ? '25%' : '12px'
                }}
              />
            ) : (
              <LogoIcon size={26} strokeWidth={2.5} />
            )}
          </div>
          <div className="brand-text-wrapper">
            <h1 className="brand-title">Madrasah Link Hub</h1>
            <span className="brand-badge">
              • {totalLinks} link tersedia
            </span>
          </div>
        </div>

        {/* Right Side: Search bar pill */}
        <div className="search-pill-wrapper">
          <input
            type="text"
            placeholder="Cari aplikasi..."
            className="search-pill-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery ? (
            <button
              className="search-pill-clear"
              onClick={() => setSearchQuery('')}
              title="Clear search"
            >
              <Icons.X size={16} />
            </button>
          ) : (
            <span className="search-pill-icon">
              <Icons.Search size={16} />
            </span>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
