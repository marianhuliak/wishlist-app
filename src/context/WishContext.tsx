import type { ReactNode } from 'react';
import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type { Wish, WishFormData, Filters, SnackbarState, WishContextType } from '../types';
import { api } from '../hooks';

const WishContext = createContext<WishContextType | undefined>(undefined);

interface WishProviderProps {
  children: ReactNode;
}

export function WishProvider({ children }: WishProviderProps) {
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<Filters>({
    sortByDate: 'newest',
    sortByPrice: 'high-to-low',
  });
  const [snackbar, setSnackbar] = useState<SnackbarState>({
    show: false,
    message: '',
    type: 'success',
  });

  const showSnackbar = useCallback((message: string, type: 'success' | 'error') => {
    setSnackbar({ show: true, message, type });
    setTimeout(() => {
      setSnackbar(prev => ({ ...prev, show: false }));
    }, 3000);
  }, []);

  const hideSnackbar = useCallback(() => {
    setSnackbar(prev => ({ ...prev, show: false }));
  }, []);

  const sortWishes = useCallback((wishList: Wish[], currentFilters: Filters): Wish[] => {
    return [...wishList].sort((a, b) => {
      // First sort by date
      const dateA = new Date(a.createdAt).getTime();
      const dateB = new Date(b.createdAt).getTime();
      const dateComparison = currentFilters.sortByDate === 'newest' 
        ? dateB - dateA 
        : dateA - dateB;
      
      if (dateComparison !== 0) return dateComparison;
      
      // Then by price
      return currentFilters.sortByPrice === 'high-to-low' 
        ? b.price - a.price 
        : a.price - b.price;
    });
  }, []);

  const fetchWishes = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.get<Wish[]>('/wishes');
      setWishes(sortWishes(data, filters));
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch wishes';
      setError(errorMessage);
      showSnackbar('Failed to load wishes', 'error');
    } finally {
      setLoading(false);
    }
  }, [filters, sortWishes, showSnackbar]);

  const addWish = useCallback(async (wishData: WishFormData): Promise<boolean> => {
    try {
      const newWish: Omit<Wish, 'id'> = {
        ...wishData,
        createdAt: new Date().toISOString(),
      };
      const created = await api.post<Wish>('/wishes', newWish);
      setWishes(prev => sortWishes([...prev, created], filters));
      showSnackbar('Wish added successfully!', 'success');
      return true;
    } catch {
      showSnackbar('Failed to add wish', 'error');
      return false;
    }
  }, [filters, sortWishes, showSnackbar]);

  const updateWish = useCallback(async (id: number, wishData: WishFormData): Promise<boolean> => {
    try {
      const existingWish = wishes.find(w => w.id === id);
      if (!existingWish) throw new Error('Wish not found');
      
      const updated = await api.put<Wish>(`/wishes/${id}`, {
        ...existingWish,
        ...wishData,
      });
      setWishes(prev => sortWishes(
        prev.map(w => w.id === id ? updated : w),
        filters
      ));
      showSnackbar('Wish updated successfully!', 'success');
      return true;
    } catch {
      showSnackbar('Failed to update wish', 'error');
      return false;
    }
  }, [wishes, filters, sortWishes, showSnackbar]);

  const deleteWish = useCallback(async (id: number): Promise<boolean> => {
    try {
      await api.delete(`/wishes/${id}`);
      setWishes(prev => prev.filter(w => w.id !== id));
      showSnackbar('Wish deleted successfully!', 'success');
      return true;
    } catch {
      showSnackbar('Failed to delete wish', 'error');
      return false;
    }
  }, [showSnackbar]);

  const getWishById = useCallback((id: number): Wish | undefined => {
    return wishes.find(w => w.id === id);
  }, [wishes]);

  // Re-sort wishes when filters change
  useEffect(() => {
    if (wishes.length > 0) {
      setWishes(prev => sortWishes(prev, filters));
    }
  }, [filters, sortWishes]);

  // Initial fetch
  useEffect(() => {
    fetchWishes();
  }, []);

  const value: WishContextType = {
    wishes,
    loading,
    error,
    filters,
    snackbar,
    setFilters,
    fetchWishes,
    addWish,
    updateWish,
    deleteWish,
    getWishById,
    showSnackbar,
    hideSnackbar,
  };

  return (
    <WishContext.Provider value={value}>
      {children}
    </WishContext.Provider>
  );
}

export function useWishContext(): WishContextType {
  const context = useContext(WishContext);
  if (context === undefined) {
    throw new Error('useWishContext must be used within a WishProvider');
  }
  return context;
}
