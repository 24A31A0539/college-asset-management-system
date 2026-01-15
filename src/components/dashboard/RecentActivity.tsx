import React from 'react';
import { Package, ArrowRightLeft, Wrench, AlertTriangle } from 'lucide-react';
import { AssetHistory } from '@/types/asset';
import { cn } from '@/lib/utils';

interface RecentActivityProps {
  history: AssetHistory[];
}

const actionIcons = {
  issued: ArrowRightLeft,
  returned: Package,
  maintenance: Wrench,
  status_change: AlertTriangle,
};

const actionColors = {
  issued: 'bg-info/10 text-info',
  returned: 'bg-success/10 text-success',
  maintenance: 'bg-warning/10 text-warning',
  status_change: 'bg-muted text-muted-foreground',
};

const RecentActivity: React.FC<RecentActivityProps> = ({ history }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Recent Activity</h3>
        <button className="text-sm text-primary hover:underline">View all</button>
      </div>

      <div className="space-y-4">
        {history.map((item, index) => {
          const Icon = actionIcons[item.action];
          return (
            <div
              key={item.id}
              className="flex items-start gap-4 pb-4 border-b border-border last:border-0 last:pb-0 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={cn(
                'flex h-10 w-10 items-center justify-center rounded-full shrink-0',
                actionColors[item.action]
              )}>
                <Icon className="h-5 w-5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">{item.details}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  by {item.performedBy} • {formatDate(item.performedAt)}
                </p>
              </div>
              <span className={cn(
                'status-badge shrink-0 capitalize',
                item.action === 'issued' && 'status-issued',
                item.action === 'returned' && 'status-available',
                item.action === 'maintenance' && 'status-maintenance',
              )}>
                {item.action.replace('_', ' ')}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RecentActivity;
