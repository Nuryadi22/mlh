import React, { useState } from 'react';
import * as Icons from 'lucide-react';

const AppDetailCard = ({ link, category, adminMode, onEdit, onDelete, onToast, onOpenDetail }) => {
  const [copied, setCopied] = useState(false);
  const [logoError, setLogoError] = useState(false);

  // Copy URL to clipboard
  const handleCopy = async (e) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(link.url);
      setCopied(true);
      onToast(`Tautan "${link.title}" berhasil disalin ke clipboard!`, 'success');
      
      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (err) {
      onToast('Gagal menyalin tautan!', 'error');
    }
  };

  const catColor = category?.color || '#0b8a5a';
  const catLightColor = `${catColor}15`; // 8% opacity

  const cardStyle = {
    '--category-color': catColor,
    '--category-color-light': catLightColor
  };

  // Render dynamic official logo, custom logo, or Lucide vector icon
  const renderLogo = () => {
    if (link.logoUrl && !logoError) {
      return (
        <img 
          src={link.logoUrl} 
          alt={link.title} 
          className="app-card-logo"
          onError={() => setLogoError(true)}
        />
      );
    }
    
    // Fallback to custom selected Lucide icon, or default Link icon
    const iconName = link.icon && link.icon !== 'Link' ? link.icon : 'Link';
    const CustomIcon = Icons[iconName] || Icons.Link;
    
    return <CustomIcon size={22} style={{ color: 'var(--category-color)' }} />;
  };

  return (
    <div className="app-detail-card" style={cardStyle}>
      {/* Header section (Brand Logo + Title area) */}
      <div className="app-card-header">
        <div className="app-card-logo-container">
          {renderLogo()}
        </div>
        <div className="app-card-title-area">
          <h3 className="app-card-title" title={link.title}>
            {link.title}
          </h3>
          {category && (
            <span className="app-card-badge">
              {category.name}
            </span>
          )}
        </div>
      </div>

      {/* Body section (Full Description) */}
      <p className="app-card-desc">
        {link.description || 'Tidak ada deskripsi tersedia untuk aplikasi ini.'}
      </p>

      {/* Footer section (Aksi Buttons) */}
      <div className="app-card-footer">
        <a 
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="app-card-btn open"
          title={`Buka ${link.title}`}
        >
          <Icons.ExternalLink size={14} />
          <span>Buka</span>
        </a>

        <button
          className={`app-card-btn copy ${copied ? 'copied' : ''}`}
          onClick={handleCopy}
          title="Salin ke clipboard"
        >
          {copied ? <Icons.Check size={14} /> : <Icons.Copy size={14} />}
          <span>{copied ? 'Tersalin' : 'Salin'}</span>
        </button>

        {/* Account credentials modal trigger */}
        <button
          className="app-card-btn detail"
          onClick={() => onOpenDetail(link)}
          title="Detail Akses Akun"
        >
          <Icons.Key size={14} />
          <span>Detail</span>
        </button>

        {/* Admin operations visible next to Copy button in Admin Mode */}
        {adminMode && (
          <>
            <button
              className="app-card-btn edit"
              onClick={() => onEdit(link)}
              title="Edit Tautan"
              style={{ flex: '0 0 auto', width: '36px' }}
            >
              <Icons.Edit2 size={13} />
            </button>
            <button
              className="app-card-btn delete"
              onClick={() => onDelete(link.id)}
              title="Hapus Tautan"
              style={{ flex: '0 0 auto', width: '36px' }}
            >
              <Icons.Trash2 size={13} />
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default AppDetailCard;

