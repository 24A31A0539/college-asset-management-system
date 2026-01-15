import React from 'react';
import { ArrowRightLeft, Package, Wrench, AlertTriangle } from 'lucide-react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { mockAssetHistory } from '@/data/mockData';
import { cn } from '@/lib/utils';

const actionIcons = {
  issued: ArrowRightLeft,
  returned: Package,
  maintenance: Wrench,
  status_change: AlertTriangle,
};

const actionColors = {
  issued: 'bg-info text-info-foreground',
  returned: 'bg-success text-success-foreground',
  maintenance: 'bg-warning text-warning-foreground',
  status_change: 'bg-muted text-muted-foreground',
};

const History: React.FC = () => {
  const formatDateTime = (dateString: string) => {
    const date = new Date(dateString);
    return {
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      time: date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
    };
  };

  return (
    <DashboardLayout
      title="Asset History"
      subtitle="Complete audit trail of all asset activities"
    >
      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-6 top-0 bottom-0 w-px bg-border" />

        {/* Timeline Items */}
        <div className="space-y-6">
          {mockAssetHistory.map((item, index) => {
            const Icon = actionIcons[item.action];
            const { date, time } = formatDateTime(item.performedAt);

            return (
              <div
                key={item.id}
                className="relative pl-16 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Icon */}
                <div className={cn(
                  'absolute left-3 flex h-6 w-6 items-center justify-center rounded-full',
                  actionColors[item.action]
                )}>
                  <Icon className="h-3.5 w-3.5" />
                </div>

                {/* Content Card */}
                <div className="bg-card border border-border rounded-xl p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-medium text-foreground">{item.details}</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        by {item.performedBy}
                      </p>
                      {item.previousStatus && item.newStatus && (
                        <div className="flex items-center gap-2 mt-3">
                          <span className="status-badge status-maintenance capitalize">
                            {item.previousStatus}
                          </span>
                          <span className="text-muted-foreground">→</span>
                          <span className="status-badge status-issued capitalize">
                            {item.newStatus}
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm font-medium text-foreground">{date}</p>
                      <p className="text-xs text-muted-foreground">{time}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default History;
