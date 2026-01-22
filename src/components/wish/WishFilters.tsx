import { Plus, Calendar, DollarSign } from 'lucide-react';
import type { Filters, SortByDate, SortByPrice } from '../../types';
import { Button, Select } from '../ui';

interface WishFiltersProps {
  filters: Filters;
  onFiltersChange: (filters: Filters) => void;
  onAddClick: () => void;
}

const dateOptions = [
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
];

const priceOptions = [
  { value: 'high-to-low', label: 'Price: High to Low' },
  { value: 'low-to-high', label: 'Price: Low to High' },
];

export function WishFilters({ filters, onFiltersChange, onAddClick }: WishFiltersProps) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-6">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-gray-400 hidden sm:block" />
            <Select
              options={dateOptions}
              value={filters.sortByDate}
              onChange={(value) => onFiltersChange({ ...filters, sortByDate: value as SortByDate })}
              className="min-w-[160px]"
            />
          </div>
          <div className="flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-gray-400 hidden sm:block" />
            <Select
              options={priceOptions}
              value={filters.sortByPrice}
              onChange={(value) => onFiltersChange({ ...filters, sortByPrice: value as SortByPrice })}
              className="min-w-[180px]"
            />
          </div>
        </div>
        <Button
          onClick={onAddClick}
          icon={<Plus className="w-5 h-5" />}
          className="w-full sm:w-auto"
        >
          Add Wish
        </Button>
      </div>
    </div>
  );
}
