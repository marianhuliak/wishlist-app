import { useState, useMemo } from 'react';
import type { Wish } from '../../types';
import { WishCard } from './WishCard';
import { Button, Spinner } from '../ui';
import { Package, ChevronLeft, ChevronRight } from 'lucide-react';

interface WishGridProps {
  wishes: Wish[];
  loading: boolean;
  onEditWish: (wish: Wish) => void;
}

const ITEMS_PER_PAGE = 6;

export function WishGrid({ wishes, loading, onEditWish }: WishGridProps) {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(wishes.length / ITEMS_PER_PAGE);

  const paginatedWishes = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return wishes.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [wishes, currentPage]);

  // Reset to page 1 when wishes change significantly
  useMemo(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(totalPages);
    }
  }, [totalPages, currentPage]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  if (wishes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
        <div className="w-20 h-20 rounded-full bg-indigo-100 flex items-center justify-center mb-4">
          <Package className="w-10 h-10 text-indigo-500" />
        </div>
        <h3 className="text-xl font-semibold text-gray-800 mb-2">No wishes yet</h3>
        <p className="text-gray-500 max-w-sm">
          Start building your wishlist by clicking the "Add Wish" button above!
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {paginatedWishes.map((wish) => (
          <WishCard key={wish.id} wish={wish} onEdit={onEditWish} />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-8">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
            disabled={currentPage === 1}
            icon={<ChevronLeft className="w-4 h-4" />}
          >
            Previous
          </Button>
          
          <div className="flex items-center gap-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-10 h-10 rounded-lg font-medium transition-colors ${
                  page === currentPage
                    ? 'bg-indigo-600 text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {page}
              </button>
            ))}
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
            disabled={currentPage === totalPages}
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      )}
    </>
  );
}
