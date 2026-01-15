import React, { useState, useMemo } from 'react';
import { Plus, Download, Upload } from 'lucide-react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import AssetTable from '@/components/assets/AssetTable';
import AssetFilters from '@/components/assets/AssetFilters';
import AssetModal from '@/components/assets/AssetModal';
import { mockAssets } from '@/data/mockData';
import { Asset, AssetCategory, AssetStatus } from '@/types/asset';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from '@/hooks/use-toast';

const Assets: React.FC = () => {
  const { user } = useAuth();
  const [assets, setAssets] = useState<Asset[]>(mockAssets);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<AssetCategory | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<AssetStatus | 'all'>('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'add' | 'edit' | 'view'>('add');
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);

  const filteredAssets = useMemo(() => {
    return assets.filter((asset) => {
      const matchesSearch =
        asset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        asset.assetId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        asset.location.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory = categoryFilter === 'all' || asset.category === categoryFilter;
      const matchesStatus = statusFilter === 'all' || asset.status === statusFilter;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [assets, searchTerm, categoryFilter, statusFilter]);

  const handleAddAsset = () => {
    setSelectedAsset(null);
    setModalMode('add');
    setModalOpen(true);
  };

  const handleEditAsset = (asset: Asset) => {
    setSelectedAsset(asset);
    setModalMode('edit');
    setModalOpen(true);
  };

  const handleViewAsset = (asset: Asset) => {
    setSelectedAsset(asset);
    setModalMode('view');
    setModalOpen(true);
  };

  const handleDeleteAsset = (asset: Asset) => {
    if (window.confirm(`Are you sure you want to delete "${asset.name}"?`)) {
      setAssets(assets.filter((a) => a.id !== asset.id));
      toast({
        title: 'Asset Deleted',
        description: `${asset.name} has been removed.`,
      });
    }
  };

  const handleSaveAsset = (assetData: Partial<Asset>) => {
    if (modalMode === 'add') {
      const newAsset: Asset = {
        ...assetData,
        id: String(Date.now()),
      } as Asset;
      setAssets([newAsset, ...assets]);
    } else if (modalMode === 'edit' && selectedAsset) {
      setAssets(
        assets.map((a) =>
          a.id === selectedAsset.id ? { ...a, ...assetData } : a
        )
      );
    }
  };

  const canManageAssets = user?.role === 'admin' || user?.role === 'staff';

  return (
    <DashboardLayout
      title="Asset Inventory"
      subtitle={`${filteredAssets.length} assets found`}
    >
      {/* Actions Bar */}
      <div className="flex flex-col lg:flex-row gap-4 mb-6">
        <div className="flex-1">
          <AssetFilters
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            categoryFilter={categoryFilter}
            onCategoryChange={setCategoryFilter}
            statusFilter={statusFilter}
            onStatusChange={setStatusFilter}
          />
        </div>

        {canManageAssets && (
          <div className="flex gap-3">
            <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-border text-foreground font-medium hover:bg-muted transition-colors">
              <Download className="h-4 w-4" />
              Export
            </button>
            <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-border text-foreground font-medium hover:bg-muted transition-colors">
              <Upload className="h-4 w-4" />
              Import
            </button>
            <button onClick={handleAddAsset} className="btn-primary">
              <Plus className="h-4 w-4" />
              Add Asset
            </button>
          </div>
        )}
      </div>

      {/* Asset Table */}
      <AssetTable
        assets={filteredAssets}
        onEdit={handleEditAsset}
        onDelete={handleDeleteAsset}
        onView={handleViewAsset}
      />

      {/* Asset Modal */}
      <AssetModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveAsset}
        asset={selectedAsset}
        mode={modalMode}
      />
    </DashboardLayout>
  );
};

export default Assets;
