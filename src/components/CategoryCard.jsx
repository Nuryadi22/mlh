import React, { useState } from 'react';
import * as Icons from 'lucide-react';

const CategoryCard = ({ category, links, adminMode, onEditLink, onDeleteLink, onToast }) => {
  const [copiedId, setCopiedId] = useState(null);



  // Copy link handler
  const handleCopy = async (e, id, title, url) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(id);
      onToast(`Tautan "${title}" berhasil disalin ke clipboard!`, 'success');
      
      setTimeout(() => {
        setCopiedId(null);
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

  const HeaderIcon = Icons[category?.icon] || Icons.Folder;

  return (
    <div className="category-card-box" style={cardStyle}>
      {/* Category Card Header */}
      <div className="category-box-header">
        <div className="category-box-title">
          <span className="category-header-icon">
            <HeaderIcon size={16} />
          </span>
          <span>{category?.emoji}</span>
          <span>{category?.name}</span>
        </div>
        <span className="category-box-count">
          {links.length} {links.length === 1 ? 'link' : 'links'}
        </span>
      </div>

      {/* Vertical Link Row Listing */}
      <div className="portal-list-container">
        {links.map((link, idx) => {
          const isCopied = copiedId === link.id;
          
          // Check if link title starts with a dot "•" to indent it slightly
          const isIndented = link.title.startsWith('•');

          return (
            <React.Fragment key={link.id}>
              <div className="portal-list-row">
                <div className="portal-row-left">
                  {/* Colored Circle Index badge */}
                  <span className="portal-row-index">
                    {idx + 1}
                  </span>
                  
                  {/* Title */}
                  <span className={`portal-row-title ${isIndented ? 'indented' : ''}`} title={link.title}>
                    {link.title}
                  </span>
                </div>

                {/* Action Buttons (External Open, Copy, CMS Edit/Delete) */}
                <div className={`portal-row-actions ${adminMode ? 'admin-active' : ''}`}>
                  <a 
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="portal-row-btn"
                    title={`Buka ${link.title}`}
                  >
                    <Icons.ExternalLink size={14} />
                  </a>

                  <button
                    className={`portal-row-btn ${isCopied ? 'copied' : ''}`}
                    onClick={(e) => handleCopy(e, link.id, link.title, link.url)}
                    title="Salin Tautan"
                  >
                    {isCopied ? <Icons.Check size={14} /> : <Icons.Copy size={14} />}
                  </button>

                  {adminMode && (
                    <>
                      <button
                        className="portal-row-btn edit"
                        onClick={() => onEditLink(link)}
                        title="Edit Tautan"
                      >
                        <Icons.Edit2 size={13} />
                      </button>
                      <button
                        className="portal-row-btn delete"
                        onClick={() => onDeleteLink(link.id)}
                        title="Hapus Tautan"
                      >
                        <Icons.Trash2 size={13} />
                      </button>
                    </>
                  )}
                </div>
              </div>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryCard;


