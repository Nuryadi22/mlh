import React from 'react';
import * as Icons from 'lucide-react';

const CategoryFilters = ({ 
  categories, 
  activeCategory, 
  setActiveCategory, 
  adminMode, 
  onDeleteCategory,
  onReorderCategories,
  onPersistReorder
}) => {
  const [draggedIndex, setDraggedIndex] = React.useState(null);
  
  const handleDeleteClick = (e, catId, catName) => {
    e.stopPropagation(); // Avoid switching category filters when clicking the delete trash icon!
    onDeleteCategory(catId, catName);
  };

  const handleDragStart = (e, index) => {
    if (categories[index].id === 'all') return;
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
    // To support Firefox
    e.dataTransfer.setData('text/plain', index);
  };

  const handleDragOver = (e, index) => {
    e.preventDefault();
    if (categories[index].id === 'all') return;
    if (draggedIndex === null || draggedIndex === index) return;
    
    const newCategories = [...categories];
    const draggedItem = newCategories[draggedIndex];
    
    // Remove dragged item and insert at new index
    newCategories.splice(draggedIndex, 1);
    newCategories.splice(index, 0, draggedItem);
    
    setDraggedIndex(index);
    onReorderCategories(newCategories); // Real-time preview shift!
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
    if (onPersistReorder) {
      onPersistReorder();
    }
  };

  return (
    <nav className={`categories-pills-nav ${adminMode ? 'admin-active' : ''}`} aria-label="Category navigation tabs">
      {categories.map((cat, idx) => {
        const isActive = activeCategory === cat.id;
        const canDelete = adminMode && cat.id !== 'all';
        const isDragged = draggedIndex === idx;

        // Add custom variable to style active tab colors dynamically if needed
        const tabStyle = isActive ? {
          '--primary': cat.color || '#0b8a5a'
        } : {};

        return (
          <div 
            key={cat.id} 
            className={`pill-tab-wrapper ${canDelete ? 'has-delete' : ''} ${isDragged ? 'dragging' : ''} ${cat.id === 'all' ? 'virtual-all' : ''}`}
            style={tabStyle}
            draggable={adminMode && cat.id !== 'all'}
            onDragStart={(e) => handleDragStart(e, idx)}
            onDragOver={(e) => handleDragOver(e, idx)}
            onDragEnd={handleDragEnd}
          >
            <button
              className={`pill-tab ${isActive ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              {/* Render screenshot-faithful category emojis */}
              <span>{cat.emoji}</span>
              <span>{cat.name}</span>
            </button>
            
            {canDelete && (
              <button
                className="pill-tab-delete"
                onClick={(e) => handleDeleteClick(e, cat.id, cat.name)}
                title={`Hapus Kategori "${cat.name}"`}
                aria-label={`Delete category ${cat.name}`}
              >
                <Icons.Trash2 size={10} />
              </button>
            )}
          </div>
        );
      })}
    </nav>
  );
};

export default CategoryFilters;
