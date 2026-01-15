import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { Asset, AssetCategory, AssetStatus } from '@/types/asset';
import { toast } from '@/hooks/use-toast';

interface AssetModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (asset: Partial<Asset>) => void;
  asset?: Asset | null;
  mode: 'add' | 'edit' | 'view';
}

const AssetModal: React.FC<AssetModalProps> = ({ isOpen, onClose, onSave, asset, mode }) => {
  const [formData, setFormData] = useState<Partial<Asset>>({
    name: '',
    assetId: '',
    category: 'computer',
    status: 'available',
    condition: 'good',
    location: '',
    purchaseDate: '',
    warrantyExpiry: '',
    value: 0,
    notes: '',
  });

  useEffect(() => {
    if (asset) {
      setFormData(asset);
    } else {
      setFormData({
        name: '',
        assetId: `AST-${String(Date.now()).slice(-6)}`,
        category: 'computer',
        status: 'available',
        condition: 'good',
        location: '',
        purchaseDate: new Date().toISOString().split('T')[0],
        warrantyExpiry: '',
        value: 0,
        notes: '',
      });
    }
  }, [asset, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.location) {
      toast({
        title: 'Validation Error',
        description: 'Please fill in all required fields.',
        variant: 'destructive',
      });
      return;
    }
    onSave(formData);
    toast({
      title: mode === 'add' ? 'Asset Created' : 'Asset Updated',
      description: `${formData.name} has been ${mode === 'add' ? 'added' : 'updated'} successfully.`,
    });
    onClose();
  };

  if (!isOpen) return null;

  const isViewMode = mode === 'view';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-foreground/20 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-card border border-border rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <h2 className="text-xl font-semibold text-foreground">
            {mode === 'add' && 'Add New Asset'}
            {mode === 'edit' && 'Edit Asset'}
            {mode === 'view' && 'Asset Details'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-muted transition-colors"
          >
            <X className="h-5 w-5 text-muted-foreground" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Asset ID */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Asset ID
              </label>
              <input
                type="text"
                value={formData.assetId}
                onChange={(e) => setFormData({ ...formData, assetId: e.target.value })}
                className="input-field font-mono"
                disabled={isViewMode}
                required
              />
            </div>

            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Name *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="input-field"
                disabled={isViewMode}
                required
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Category
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value as AssetCategory })}
                className="input-field"
                disabled={isViewMode}
              >
                <option value="classroom">Classroom</option>
                <option value="lab_equipment">Lab Equipment</option>
                <option value="computer">Computer</option>
                <option value="projector">Projector</option>
                <option value="furniture">Furniture</option>
                <option value="software_license">Software License</option>
              </select>
            </div>

            {/* Status */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Status
              </label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as AssetStatus })}
                className="input-field"
                disabled={isViewMode}
              >
                <option value="available">Available</option>
                <option value="issued">Issued</option>
                <option value="maintenance">Under Maintenance</option>
                <option value="damaged">Damaged</option>
              </select>
            </div>

            {/* Condition */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Condition
              </label>
              <select
                value={formData.condition}
                onChange={(e) => setFormData({ ...formData, condition: e.target.value as Asset['condition'] })}
                className="input-field"
                disabled={isViewMode}
              >
                <option value="excellent">Excellent</option>
                <option value="good">Good</option>
                <option value="fair">Fair</option>
                <option value="poor">Poor</option>
              </select>
            </div>

            {/* Location */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Location *
              </label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="input-field"
                disabled={isViewMode}
                required
              />
            </div>

            {/* Purchase Date */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Purchase Date
              </label>
              <input
                type="date"
                value={formData.purchaseDate}
                onChange={(e) => setFormData({ ...formData, purchaseDate: e.target.value })}
                className="input-field"
                disabled={isViewMode}
              />
            </div>

            {/* Warranty Expiry */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Warranty Expiry
              </label>
              <input
                type="date"
                value={formData.warrantyExpiry || ''}
                onChange={(e) => setFormData({ ...formData, warrantyExpiry: e.target.value })}
                className="input-field"
                disabled={isViewMode}
              />
            </div>

            {/* Value */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Value ($)
              </label>
              <input
                type="number"
                value={formData.value}
                onChange={(e) => setFormData({ ...formData, value: parseFloat(e.target.value) || 0 })}
                className="input-field"
                disabled={isViewMode}
                min="0"
                step="0.01"
              />
            </div>

            {/* Notes */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-foreground mb-2">
                Notes
              </label>
              <textarea
                value={formData.notes || ''}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="input-field min-h-[100px] resize-none"
                disabled={isViewMode}
                rows={3}
              />
            </div>
          </div>

          {/* Actions */}
          {!isViewMode && (
            <div className="flex justify-end gap-3 mt-6 pt-6 border-t border-border">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-lg border border-border text-foreground font-medium hover:bg-muted transition-colors"
              >
                Cancel
              </button>
              <button type="submit" className="btn-primary">
                {mode === 'add' ? 'Add Asset' : 'Save Changes'}
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default AssetModal;
