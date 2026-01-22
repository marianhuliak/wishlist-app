export interface Wish {
  id: number;
  title: string;
  description: string;
  price: number;
  imageUrl: string;
  createdAt: string;
}

export type WishFormData = Omit<Wish, 'id' | 'createdAt'>;

export type SortByDate = 'newest' | 'oldest';
export type SortByPrice = 'high-to-low' | 'low-to-high';

export interface Filters {
  sortByDate: SortByDate;
  sortByPrice: SortByPrice;
}

export interface SnackbarState {
  show: boolean;
  message: string;
  type: 'success' | 'error';
}

export interface WishContextType {
  wishes: Wish[];
  loading: boolean;
  error: string | null;
  filters: Filters;
  snackbar: SnackbarState;
  setFilters: (filters: Filters) => void;
  fetchWishes: () => Promise<void>;
  addWish: (wish: WishFormData) => Promise<boolean>;
  updateWish: (id: number, wish: WishFormData) => Promise<boolean>;
  deleteWish: (id: number) => Promise<boolean>;
  getWishById: (id: number) => Wish | undefined;
  showSnackbar: (message: string, type: 'success' | 'error') => void;
  hideSnackbar: () => void;
}
