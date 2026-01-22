import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Edit, Eye, ImageOff } from 'lucide-react';
import type { Wish } from '../../types';
import { Button, ConfirmModal } from '../ui';
import { useWishContext } from '../../context';

interface WishCardProps {
  wish: Wish;
  onEdit: (wish: Wish) => void;
}

export function WishCard({ wish, onEdit }: WishCardProps) {
  const { deleteWish } = useWishContext();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleDelete = async () => {
    setDeleting(true);
    const success = await deleteWish(wish.id);
    if (success) {
      setShowDeleteModal(false);
    }
    setDeleting(false);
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
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col">
        <div className="relative aspect-video bg-gray-100">
          {imageError ? (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
              <ImageOff className="w-12 h-12 text-gray-300" />
            </div>
          ) : (
            <img
              src={wish.imageUrl}
              alt={wish.title}
              className="w-full h-full object-cover"
              onError={() => setImageError(true)}
            />
          )}
          <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
            <span className="text-sm font-semibold text-indigo-600">
              {formatPrice(wish.price)}
            </span>
          </div>
        </div>
        
        <div className="p-4 flex-1 flex flex-col">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-800 mb-1 line-clamp-1">
              {wish.title}
            </h3>
            <p className="text-sm text-gray-500 mb-2">
              Added {formatDate(wish.createdAt)}
            </p>
            <p className="text-gray-600 text-sm line-clamp-2">
              {wish.description}
            </p>
          </div>
          
          <div className="flex gap-2 mt-4 pt-4 border-t border-gray-100">
            <Button
              variant="danger"
              size="sm"
              onClick={() => setShowDeleteModal(true)}
              icon={<Trash2 className="w-4 h-4" />}
              className="flex-1"
            >
              Delete
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => onEdit(wish)}
              icon={<Edit className="w-4 h-4" />}
              className="flex-1"
            >
              Edit
            </Button>
            <Link to={`/wish/${wish.id}`} className="flex-1">
              <Button
                variant="primary"
                size="sm"
                icon={<Eye className="w-4 h-4" />}
                className="w-full"
              >
                View
              </Button>
            </Link>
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
    </>
  );
}
