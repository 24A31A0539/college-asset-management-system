import React from 'react';
import { AlertTriangle, Clock, Shield, Package } from 'lucide-react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { mockAssets } from '@/data/mockData';
import { cn } from '@/lib/utils';

const Alerts: React.FC = () => {
  const today = new Date();
  const thirtyDaysFromNow = new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000);

  // Generate alerts based on asset data
  const alerts = [
    ...mockAssets
      .filter((a) => {
        if (!a.warrantyExpiry) return false;
        const expiry = new Date(a.warrantyExpiry);
        return expiry >= today && expiry <= thirtyDaysFromNow;
      })
      .map((a) => ({
        id: `warranty-${a.id}`,
        type: 'warranty' as const,
        title: 'Warranty Expiring Soon',
        message: `${a.name} (${a.assetId}) warranty expires on ${new Date(a.warrantyExpiry!).toLocaleDateString()}`,
        priority: 'high' as const,
        date: a.warrantyExpiry!,
      })),
    ...mockAssets
      .filter((a) => a.status === 'damaged')
      .map((a) => ({
        id: `damaged-${a.id}`,
        type: 'damage' as const,
        title: 'Asset Damaged',
        message: `${a.name} (${a.assetId}) is marked as damaged and needs attention`,
        priority: 'critical' as const,
        date: today.toISOString(),
      })),
    ...mockAssets
      .filter((a) => a.status === 'maintenance')
      .map((a) => ({
        id: `maintenance-${a.id}`,
        type: 'maintenance' as const,
        title: 'Under Maintenance',
        message: `${a.name} (${a.assetId}) is currently under maintenance`,
        priority: 'medium' as const,
        date: a.lastMaintenanceDate || today.toISOString(),
      })),
  ].sort((a, b) => {
    const priorityOrder = { critical: 0, high: 1, medium: 2, low: 3 };
    return priorityOrder[a.priority] - priorityOrder[b.priority];
  });

  const alertIcons = {
    warranty: Clock,
    damage: AlertTriangle,
    maintenance: Shield,
    low_stock: Package,
  };

  const priorityStyles = {
    critical: 'border-l-destructive bg-destructive/5',
    high: 'border-l-warning bg-warning/5',
    medium: 'border-l-info bg-info/5',
    low: 'border-l-muted bg-muted/5',
  };

  const priorityBadge = {
    critical: 'bg-destructive/10 text-destructive',
    high: 'bg-warning/10 text-warning',
    medium: 'bg-info/10 text-info',
    low: 'bg-muted text-muted-foreground',
  };

  return (
    <DashboardLayout
      title="Alerts & Notifications"
      subtitle="Important updates requiring attention"
    >
      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-destructive/10 border border-destructive/20 rounded-xl p-4">
          <p className="text-2xl font-bold text-destructive">
            {alerts.filter((a) => a.priority === 'critical').length}
          </p>
          <p className="text-sm text-muted-foreground">Critical Alerts</p>
        </div>
        <div className="bg-warning/10 border border-warning/20 rounded-xl p-4">
          <p className="text-2xl font-bold text-warning">
            {alerts.filter((a) => a.priority === 'high').length}
          </p>
          <p className="text-sm text-muted-foreground">High Priority</p>
        </div>
        <div className="bg-info/10 border border-info/20 rounded-xl p-4">
          <p className="text-2xl font-bold text-info">
            {alerts.filter((a) => a.priority === 'medium').length}
          </p>
          <p className="text-sm text-muted-foreground">Medium Priority</p>
        </div>
      </div>

      {/* Alerts List */}
      <div className="space-y-4">
        {alerts.map((alert, index) => {
          const Icon = alertIcons[alert.type];
          return (
            <div
              key={alert.id}
              className={cn(
                'border-l-4 rounded-xl p-5 animate-slide-up',
                priorityStyles[alert.priority]
              )}
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="flex items-start gap-4">
                <div className={cn('p-2 rounded-lg', priorityBadge[alert.priority])}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-foreground">{alert.title}</h3>
                    <span className={cn('status-badge', priorityBadge[alert.priority])}>
                      {alert.priority.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{alert.message}</p>
                </div>
                <button className="px-3 py-1.5 rounded-lg border border-border text-sm font-medium hover:bg-muted transition-colors">
                  View
                </button>
              </div>
            </div>
          );
        })}

        {alerts.length === 0 && (
          <div className="text-center py-12 bg-card border border-border rounded-xl">
            <Shield className="h-12 w-12 text-success mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground">All Clear!</h3>
            <p className="text-sm text-muted-foreground">No alerts at this time</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Alerts;
