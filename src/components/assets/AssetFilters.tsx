import React from 'react';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';
import { AssetCategory, AssetStatus } from '@/types/asset';

interface AssetFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  categoryFilter: AssetCategory | 'all';
  onCategoryChange: (value: AssetCategory | 'all') => void;
  statusFilter: AssetStatus | 'all';
  onStatusChange: (value: AssetStatus | 'all') => void;
}

const AssetFilters: React.FC<AssetFiltersProps> = ({
  searchTerm,
  onSearchChange,
  categoryFilter,
  onCategoryChange,
  statusFilter,
  onStatusChange,
}) => {
  return (
    <div className="flex flex-col sm:flex-row gap-4 animate-fade-in">
      {/* Search */}
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search by name, ID, or location..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="input-field pl-10"
        />
      </div>

      {/* Category Filter */}
      <div className="relative">
        <Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
        <select
          value={categoryFilter}
          onChange={(e) => onCategoryChange(e.target.value as AssetCategory | 'all')}
          className="input-field pl-10 pr-8 appearance-none cursor-pointer min-w-[160px]"
        >
          <option value="all">All Categories</option>
          <option value="classroom">Classroom</option>
          <option value="lab_equipment">Lab Equipment</option>
          <option value="computer">Computer</option>
          <option value="projector">Projector</option>
          <option value="furniture">Furniture</option>
          <option value="software_license">Software License</option>
        </select>
      </div>

      {/* Status Filter */}
      <div className="relative">
        <SlidersHorizontal className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
        <select
          value={statusFilter}
          onChange={(e) => onStatusChange(e.target.value as AssetStatus | 'all')}
          className="input-field pl-10 pr-8 appearance-none cursor-pointer min-w-[160px]"
        >
          <option value="all">All Statuses</option>
          <option value="available">Available</option>
          <option value="issued">Issued</option>
          <option value="maintenance">Maintenance</option>
          <option value="damaged">Damaged</option>
        </select>
      </div>
    </div>
  );
};

export default AssetFilters;
