import React from 'react';
import { Edit, Trash2, Eye, MoreHorizontal } from 'lucide-react';
import { Asset, AssetCategory } from '@/types/asset';
import { cn } from '@/lib/utils';

interface AssetTableProps {
  assets: Asset[];
  onEdit: (asset: Asset) => void;
  onDelete: (asset: Asset) => void;
  onView: (asset: Asset) => void;
}

const categoryLabels: Record<AssetCategory, string> = {
  classroom: 'Classroom',
  lab_equipment: 'Lab Equipment',
  computer: 'Computer',
  projector: 'Projector',
  furniture: 'Furniture',
  software_license: 'Software License',
};

const AssetTable: React.FC<AssetTableProps> = ({ assets, onEdit, onDelete, onView }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(value);
  };

  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden animate-fade-in">
      <div className="overflow-x-auto">
        <table className="data-table">
          <thead>
            <tr>
              <th>Asset ID</th>
              <th>Name</th>
              <th>Category</th>
              <th>Status</th>
              <th>Condition</th>
              <th>Location</th>
              <th>Value</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {assets.map((asset, index) => (
              <tr 
                key={asset.id} 
                className="animate-slide-up"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <td>
                  <span className="font-mono text-sm font-medium text-primary">
                    {asset.assetId}
                  </span>
                </td>
                <td>
                  <div>
                    <p className="font-medium text-foreground">{asset.name}</p>
                    {asset.notes && (
                      <p className="text-xs text-muted-foreground mt-0.5 truncate max-w-[200px]">
                        {asset.notes}
                      </p>
                    )}
                  </div>
                </td>
                <td>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-muted text-xs font-medium text-muted-foreground">
                    {categoryLabels[asset.category]}
                  </span>
                </td>
                <td>
                  <span className={cn(
                    'status-badge',
                    asset.status === 'available' && 'status-available',
                    asset.status === 'issued' && 'status-issued',
                    asset.status === 'maintenance' && 'status-maintenance',
                    asset.status === 'damaged' && 'status-damaged',
                  )}>
                    <span className={cn(
                      'h-1.5 w-1.5 rounded-full',
                      asset.status === 'available' && 'bg-success',
                      asset.status === 'issued' && 'bg-info',
                      asset.status === 'maintenance' && 'bg-warning',
                      asset.status === 'damaged' && 'bg-destructive',
                    )} />
                    {asset.status.charAt(0).toUpperCase() + asset.status.slice(1)}
                  </span>
                </td>
                <td>
                  <span className={cn(
                    'text-sm capitalize',
                    asset.condition === 'excellent' && 'text-success',
                    asset.condition === 'good' && 'text-info',
                    asset.condition === 'fair' && 'text-warning',
                    asset.condition === 'poor' && 'text-destructive',
                  )}>
                    {asset.condition}
                  </span>
                </td>
                <td className="text-sm text-muted-foreground">{asset.location}</td>
                <td className="text-sm font-medium text-foreground">
                  {formatCurrency(asset.value)}
                </td>
                <td>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => onView(asset)}
                      className="p-2 rounded-lg hover:bg-muted transition-colors"
                      title="View details"
                    >
                      <Eye className="h-4 w-4 text-muted-foreground" />
                    </button>
                    <button
                      onClick={() => onEdit(asset)}
                      className="p-2 rounded-lg hover:bg-muted transition-colors"
                      title="Edit asset"
                    >
                      <Edit className="h-4 w-4 text-muted-foreground" />
                    </button>
                    <button
                      onClick={() => onDelete(asset)}
                      className="p-2 rounded-lg hover:bg-destructive/10 transition-colors"
                      title="Delete asset"
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AssetTable;
