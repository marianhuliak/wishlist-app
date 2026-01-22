import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Trash2, Edit, Calendar, DollarSign, ImageOff } from 'lucide-react';
import { useWishContext } from '../context';
import { Button, ConfirmModal, Snackbar, Spinner } from '../components/ui';
import { WishForm } from '../components/wish';
import type { Wish, WishFormData } from '../types';

export function WishDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getWishById, deleteWish, updateWish, loading, snackbar, hideSnackbar } = useWishContext();
  
  const [wish, setWish] = useState<Wish | undefined>(undefined);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    if (id) {
      const foundWish = getWishById(parseInt(id));
      setWish(foundWish);
    }
  }, [id, getWishById]);

  const handleDelete = async () => {
    if (!wish) return;
    setDeleting(true);
    const success = await deleteWish(wish.id);
    if (success) {
      navigate('/');
    }
    setDeleting(false);
  };

  const handleUpdate = async (data: WishFormData) => {
    if (!wish) return false;
    const success = await updateWish(wish.id, data);
    if (success) {
      setWish({ ...wish, ...data });
    }
    return success;
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!wish) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <Link 
            to="/"
            className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-700 font-medium mb-8"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Dashboard
          </Link>
          <div className="text-center py-20">
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">Wish not found</h2>
            <p className="text-gray-500">The wish you're looking for doesn't exist or has been deleted.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <Link 
          to="/"
          className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-700 font-medium mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Dashboard
        </Link>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
          <div className="relative aspect-video md:aspect-[21/9] bg-gray-100">
            {imageError ? (
              <div className="absolute inset-0 flex items-center justify-center">
                <ImageOff className="w-20 h-20 text-gray-300" />
              </div>
            ) : (
              <img
                src={wish.imageUrl}
                alt={wish.title}
                className="w-full h-full object-cover"
                onError={() => setImageError(true)}
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 drop-shadow-lg">
                {wish.title}
              </h1>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                  <DollarSign className="w-5 h-5 text-green-300" />
                  <span className="text-white font-semibold">{formatPrice(wish.price)}</span>
                </div>
                <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                  <Calendar className="w-5 h-5 text-blue-300" />
                  <span className="text-white">{formatDate(wish.createdAt)}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 md:p-8">
            <div className="mb-8">
              <h2 className="text-lg font-semibold text-gray-800 mb-3">Description</h2>
              <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">
                {wish.description}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-gray-100">
              <Button
                variant="danger"
                onClick={() => setShowDeleteModal(true)}
                icon={<Trash2 className="w-5 h-5" />}
                className="flex-1"
              >
                Delete Wish
              </Button>
              <Button
                variant="primary"
                onClick={() => setShowEditForm(true)}
                icon={<Edit className="w-5 h-5" />}
                className="flex-1"
              >
                Edit Wish
              </Button>
            </div>
          </div>
        </div>
      </div>

      <ConfirmModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDelete}
        title="Delete Wish"
        message={`Are you sure you want to delete "${wish.title}"? This action cannot be undone.`}
        confirmText="Yes, Delete"
        cancelText="Cancel"
        loading={deleting}
      />

      <WishForm
        isOpen={showEditForm}
        onClose={() => setShowEditForm(false)}
        onSubmit={handleUpdate}
        wish={wish}
        mode="edit"
      />

      <Snackbar
        show={snackbar.show}
        message={snackbar.message}
        type={snackbar.type}
        onClose={hideSnackbar}
      />
    </div>
  );
}
