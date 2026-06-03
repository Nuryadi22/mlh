import React, { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';
import { initialCategories, initialLinks } from './data/initialData';
import Header from './components/Header';
import CategoryFilters from './components/CategoryFilters';
import CategoryCard from './components/CategoryCard';
import AppDetailCard from './components/AppDetailCard';
import AdminModal from './components/AdminModal';
import Toast from './components/Toast';
import ConfirmModal from './components/ConfirmModal';
import AdminLoginModal from './components/AdminLoginModal';
import AccountDetailModal from './components/AccountDetailModal';


function App() {
  const [links, setLinks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // State Management
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [adminMode, setAdminMode] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingLink, setEditingLink] = useState(null);
  const [detailLink, setDetailLink] = useState(null);
  const [isAdminLoginOpen, setIsAdminLoginOpen] = useState(false);

  
  // State for Custom Deletion Confirmation Modal
  const [confirmTarget, setConfirmTarget] = useState(null); // { type, id, name, title, message }
  
  // Toast notifications state
  const [toast, setToast] = useState(null);

  // Fetch initial data from MySQL database via Express API
  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const resCats = await fetch('/api/categories');
        if (!resCats.ok) throw new Error('Gagal memuat kategori');
        const dataCats = await resCats.json();
        
        const resLinks = await fetch('/api/links');
        if (!resLinks.ok) throw new Error('Gagal memuat tautan');
        const dataLinks = await resLinks.json();
        
        setCategories(dataCats);
        setLinks(dataLinks);
      } catch (err) {
        console.error('Error fetching data:', err);
        showToast('Gagal memuat data dari database MySQL!', 'error');
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  // CMS: Admin toggle password authentication workflow
  const handleAdminToggle = () => {
    if (adminMode) {
      setAdminMode(false);
      showToast('Mode Admin dinonaktifkan.', 'info');
    } else {
      setIsAdminLoginOpen(true);
    }
  };

  // Toast helper
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  // CMS: Save/Add category to MySQL
  const handleSaveCategory = async (newCat) => {
    try {
      const res = await fetch('/api/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newCat)
      });
      if (!res.ok) throw new Error('Gagal menyimpan kategori');
      const savedCat = await res.json();
      setCategories(prev => [...prev, savedCat]);
      showToast(`Kategori "${newCat.name}" berhasil ditambahkan!`, 'success');
    } catch (err) {
      showToast('Gagal menyimpan kategori ke database!', 'error');
    }
  };

  // CMS: Persist category order to MySQL
  const handlePersistReorder = async () => {
    try {
      // Exclude virtual 'all' category when persisting to the backend
      const actualCategories = categories.filter(c => c.id !== 'all');
      const orderedIds = actualCategories.map(c => c.id);

      const res = await fetch('/api/categories/reorder', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderedIds })
      });
      
      if (!res.ok) throw new Error('Gagal menyimpan urutan kategori');
      showToast('Urutan kategori berhasil diperbarui!', 'success');
    } catch (err) {
      console.error(err);
      showToast('Gagal menyimpan urutan kategori ke database!', 'error');
    }
  };

  // CMS: Delete category and its associated links
  const handleDeleteCategory = (catId, catName) => {
    setConfirmTarget({
      type: 'category',
      id: catId,
      name: catName,
      title: 'Hapus Kategori?',
      message: `Apakah Anda yakin ingin menghapus kategori "${catName}"?\n\nPERINGATAN: Seluruh tautan aplikasi yang ada di dalam kategori ini juga akan dihapus secara permanen!`
    });
  };

  // CMS: Save/Add/Edit link in MySQL
  const handleSaveLink = async (linkData) => {
    try {
      if (linkData.id) {
        // Edit mode (PUT)
        const res = await fetch(`/api/links/${linkData.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(linkData)
        });
        if (!res.ok) throw new Error('Gagal memperbarui tautan');
        const updatedLink = await res.json();
        setLinks(prev => prev.map(lnk => lnk.id === linkData.id ? updatedLink : lnk));
        showToast(`Tautan "${linkData.title}" berhasil diperbarui!`, 'success');
      } else {
        // Add mode (POST)
        const res = await fetch('/api/links', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(linkData)
        });
        if (!res.ok) throw new Error('Gagal menambahkan tautan');
        const addedLink = await res.json();
        setLinks(prev => [addedLink, ...prev]);
        showToast(`Tautan "${linkData.title}" berhasil ditambahkan!`, 'success');
      }
    } catch (err) {
      showToast('Gagal menyimpan tautan ke database!', 'error');
    }
  };

  // CMS: Delete link
  const handleDeleteLink = (id) => {
    const targetLink = links.find(lnk => lnk.id === id);
    setConfirmTarget({
      type: 'link',
      id: id,
      name: targetLink?.title || 'Tautan',
      title: 'Hapus Tautan Aplikasi?',
      message: `Apakah Anda yakin ingin menghapus tautan "${targetLink?.title || 'ini'}"?`
    });
  };

  // Execute the deletion in MySQL after confirmation modal approval
  const handleConfirmDelete = async () => {
    if (!confirmTarget) return;

    const { type, id, name } = confirmTarget;

    try {
      if (type === 'category') {
        // Delete category from MySQL (Associated links are deleted cascadingly on server side)
        const res = await fetch(`/api/categories/${id}`, { method: 'DELETE' });
        if (!res.ok) throw new Error('Gagal menghapus kategori');
        
        // Remove locally from state
        setLinks(prev => prev.filter(lnk => lnk.categoryId !== id));
        setCategories(prev => prev.filter(cat => cat.id !== id));

        // Reset active tab filter if we are deleting the currently viewed category
        if (activeCategory === id) {
          setActiveCategory('all');
        }

        showToast(`Kategori "${name}" beserta tautannya berhasil dihapus!`, 'info');
      } else if (type === 'link') {
        // Delete link from MySQL
        const res = await fetch(`/api/links/${id}`, { method: 'DELETE' });
        if (!res.ok) throw new Error('Gagal menghapus tautan');
        
        // Remove locally from state
        setLinks(prev => prev.filter(lnk => lnk.id !== id));
        showToast('Tautan berhasil dihapus!', 'info');
      }
    } catch (err) {
      showToast('Gagal menghapus data dari database!', 'error');
    }

    setConfirmTarget(null);
  };

  // Helper to check if a link matches the search query
  const matchesSearch = (link) => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return true;
    return (
      link.title.toLowerCase().includes(query) ||
      (link.description && link.description.toLowerCase().includes(query))
    );
  };

  // Determine what categories and links to render
  const getRenderData = () => {
    const actualCategories = categories.filter(c => c.id !== 'all');
    
    // Filter categories that contain links matching the search query
    const results = actualCategories.map(cat => {
      // Filter links under this category that match the search query
      const categoryLinks = links.filter(lnk => lnk.categoryId === cat.id && matchesSearch(lnk));
      return {
        category: cat,
        links: categoryLinks
      };
    }).filter(group => {
      // Hide category box if it has no matching links, or if we filtered by a specific category tab
      const isSelectedCat = activeCategory === 'all' || activeCategory === group.category.id;
      return isSelectedCat && group.links.length > 0;
    });

    return results;
  };

  const renderData = getRenderData();
  const totalMatchingLinks = renderData.reduce((sum, group) => sum + group.links.length, 0);

  return (
    <div className="container">
      {/* Top Header section containing Logo, Title, and Search Oval */}
      <Header 
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        totalLinks={links.length}
        adminMode={adminMode}
        setAdminMode={handleAdminToggle}
      />

      {/* Pill tabs navbar filter */}
      <CategoryFilters 
        categories={categories}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        adminMode={adminMode}
        onDeleteCategory={handleDeleteCategory}
        onReorderCategories={setCategories}
        onPersistReorder={handlePersistReorder}
      />

      {/* Main Grid area rendering individual category boxes side by side exactly like the screenshot */}
      <main aria-label="Portal Grid Kategori">
        {isLoading ? (
          <div className="portal-loading-skeleton portal-cards-grid">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="skeleton-card category-card-box" style={{ borderTop: '3px solid #cbd5e1' }}>
                <div className="skeleton-header">
                  <div className="skeleton-title"></div>
                  <div className="skeleton-count"></div>
                </div>
                <div className="skeleton-rows">
                  {[1, 2, 3].map(j => (
                    <div key={j} className="skeleton-row">
                      <div className="skeleton-circle"></div>
                      <div className="skeleton-text"></div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : renderData.length > 0 ? (
          activeCategory === 'all' ? (
            <div className="portal-cards-grid">
              {renderData.map(group => (
                <CategoryCard 
                  key={group.category.id}
                  category={group.category}
                  links={group.links}
                  adminMode={adminMode}
                  onEditLink={(lnk) => {
                    setEditingLink(lnk);
                    setIsModalOpen(true);
                  }}
                  onDeleteLink={handleDeleteLink}
                  onToast={showToast}
                />

              ))}
            </div>
          ) : (
            <div className="portal-detail-grid">
              {renderData[0].links.map(link => {
                const category = categories.find(c => c.id === link.categoryId);
                return (
                  <AppDetailCard 
                    key={link.id}
                    link={link}
                    category={category}
                    adminMode={adminMode}
                    onEdit={(lnk) => {
                      setEditingLink(lnk);
                      setIsModalOpen(true);
                    }}
                    onDelete={handleDeleteLink}
                    onToast={showToast}
                    onOpenDetail={setDetailLink}
                  />
                );
              })}
            </div>
          )
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">
              <Icons.SearchX size={32} />
            </div>
            <h3 className="empty-state-title">Tautan Tidak Ditemukan</h3>
            <p className="empty-state-desc">
              Tidak ada aplikasi yang cocok dengan kata kunci "{searchQuery}" {activeCategory !== 'all' && `di kategori ini`}. Coba gunakan kata kunci lain atau bersihkan pencarian Anda.
            </p>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
              <button 
                className="btn btn-secondary"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('all');
                }}
              >
                Bersihkan Pencarian
              </button>
              {adminMode && (
                <button 
                  className="btn btn-primary"
                  onClick={() => {
                    setEditingLink(null);
                    setIsModalOpen(true);
                  }}
                >
                  Tambah Tautan Baru
                </button>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Floating Action Button for admin to trigger Add Link form */}
      {adminMode && (
        <button 
          className="admin-fab"
          onClick={() => {
            setEditingLink(null);
            setIsModalOpen(true);
          }}
          title="Tambah Tautan Aplikasi Baru"
          aria-label="Add new link"
        >
          <Icons.Plus size={28} />
        </button>
      )}

      {/* Add/Edit Link & Category Modal Form */}
      <AdminModal 
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingLink(null);
        }}
        categories={categories}
        editingLink={editingLink}
        onSaveLink={handleSaveLink}
        onSaveCategory={handleSaveCategory}
      />

      {/* Dynamic Account Credentials Cards Modal */}
      <AccountDetailModal 
        isOpen={!!detailLink}
        onClose={() => setDetailLink(null)}
        link={detailLink}
        category={categories.find(c => c.id === detailLink?.categoryId)}
        onToast={showToast}
        adminMode={adminMode}
      />

      {/* Admin Mode password authentication modal */}
      <AdminLoginModal 
        isOpen={isAdminLoginOpen}
        onClose={() => setIsAdminLoginOpen(false)}
        onSuccess={() => {
          setAdminMode(true);
          setIsAdminLoginOpen(false);
          showToast('Mode Admin berhasil diaktifkan!', 'success');
        }}
        onToast={showToast}
      />

      {/* Beautiful confirm delete modal */}
      <ConfirmModal 
        isOpen={!!confirmTarget}
        onClose={() => setConfirmTarget(null)}
        onConfirm={handleConfirmDelete}
        title={confirmTarget?.title || ''}
        message={confirmTarget?.message || ''}
      />

      {/* Fluid popup feedback toast */}
      {toast && (
        <Toast 
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Footer Section */}
      <footer className="app-footer">
        <p className="footer-text">
          Madrasah Link Hub &copy; {new Date().getFullYear()} • Dikelola secara mandiri • <span className="footer-bold">Madrasah Ibtidaiyah Cikembulan</span>
        </p>
      </footer>
    </div>
  );
}

export default App;
