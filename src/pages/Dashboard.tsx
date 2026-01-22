import { useState } from 'react';
import { useWishContext } from '../context';
import { WishFilters, WishForm, WishGrid } from '../components/wish';
import { Snackbar } from '../components/ui';
import type { Wish, WishFormData } from '../types';
import { Sparkles } from 'lucide-react';

export function Dashboard() {
  const { 
    wishes, 
    loading, 
    filters, 
    setFilters, 
    addWish, 
    updateWish,
    snackbar,
    hideSnackbar
  } = useWishContext();
  
  const [showForm, setShowForm] = useState(false);
  const [editingWish, setEditingWish] = useState<Wish | null>(null);

  const handleAddWish = async (data: WishFormData) => {
    return await addWish(data);
  };

  const handleEditWish = async (data: WishFormData) => {
    if (!editingWish) return false;
    return await updateWish(editingWish.id, data);
  };

  const openAddForm = () => {
    setEditingWish(null);
    setShowForm(true);
  };

  const openEditForm = (wish: Wish) => {
    setEditingWish(wish);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingWish(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <header className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-200">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">My Wishlist</h1>
              <p className="text-gray-500">
                {wishes.length} {wishes.length === 1 ? 'wish' : 'wishes'} in your collection
              </p>
            </div>
          </div>
        </header>

        <WishFilters
          filters={filters}
          onFiltersChange={setFilters}
          onAddClick={openAddForm}
        />

        <WishGrid
          wishes={wishes}
          loading={loading}
          onEditWish={openEditForm}
        />

        <WishForm
          isOpen={showForm}
          onClose={closeForm}
          onSubmit={editingWish ? handleEditWish : handleAddWish}
          wish={editingWish}
          mode={editingWish ? 'edit' : 'add'}
        />

        <Snackbar
          show={snackbar.show}
          message={snackbar.message}
          type={snackbar.type}
          onClose={hideSnackbar}
        />
      </div>
    </div>
  );
}
