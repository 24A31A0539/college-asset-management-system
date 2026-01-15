import React, { useState } from 'react';
import { UserPlus, ArrowLeftRight, Search } from 'lucide-react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { mockAssets } from '@/data/mockData';
import { Asset } from '@/types/asset';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';

const Assignments: React.FC = () => {
  const [assets, setAssets] = useState<Asset[]>(mockAssets);
  const [searchTerm, setSearchTerm] = useState('');

  const issuedAssets = assets.filter((a) => a.status === 'issued');
  const availableAssets = assets.filter((a) => a.status === 'available');

  const filteredIssued = issuedAssets.filter(
    (a) =>
      a.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.assignedTo?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleReturn = (asset: Asset) => {
    setAssets(
      assets.map((a) =>
        a.id === asset.id
          ? { ...a, status: 'available' as const, assignedTo: undefined, assignedDate: undefined }
          : a
      )
    );
    toast({
      title: 'Asset Returned',
      description: `${asset.name} has been returned and is now available.`,
    });
  };

  return (
    <DashboardLayout
      title="Asset Assignments"
      subtitle="Manage asset assignments and returns"
    >
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div className="bg-info/10 border border-info/20 rounded-xl p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-3xl font-bold text-info">{issuedAssets.length}</p>
              <p className="text-sm text-muted-foreground">Currently Issued</p>
            </div>
            <ArrowLeftRight className="h-8 w-8 text-info/50" />
          </div>
        </div>
        <div className="bg-success/10 border border-success/20 rounded-xl p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-3xl font-bold text-success">{availableAssets.length}</p>
              <p className="text-sm text-muted-foreground">Available for Assignment</p>
            </div>
            <UserPlus className="h-8 w-8 text-success/50" />
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search by asset name or assignee..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="input-field pl-10"
        />
      </div>

      {/* Issued Assets List */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-border">
          <h3 className="font-semibold text-foreground">Currently Issued Assets</h3>
        </div>
        <div className="divide-y divide-border">
          {filteredIssued.map((asset, index) => (
            <div
              key={asset.id}
              className="flex items-center justify-between p-4 hover:bg-muted/30 transition-colors animate-fade-in"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-info/10 text-info font-semibold text-sm">
                  {asset.assignedTo?.charAt(0) || '?'}
                </div>
                <div>
                  <p className="font-medium text-foreground">{asset.name}</p>
                  <p className="text-sm text-muted-foreground">
                    <span className="font-mono">{asset.assetId}</span> • {asset.location}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-sm font-medium text-foreground">{asset.assignedTo}</p>
                  <p className="text-xs text-muted-foreground">
                    Since {new Date(asset.assignedDate!).toLocaleDateString()}
                  </p>
                </div>
                <button
                  onClick={() => handleReturn(asset)}
                  className="px-3 py-1.5 rounded-lg bg-success/10 text-success text-sm font-medium hover:bg-success/20 transition-colors"
                >
                  Return
                </button>
              </div>
            </div>
          ))}

          {filteredIssued.length === 0 && (
            <div className="p-8 text-center">
              <p className="text-muted-foreground">No issued assets found</p>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Assignments;
