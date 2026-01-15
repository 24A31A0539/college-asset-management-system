import React from 'react';
import { Clock, CheckCircle, AlertCircle, XCircle, MoreHorizontal } from 'lucide-react';
import { MaintenanceRequest } from '@/types/asset';
import { cn } from '@/lib/utils';

interface MaintenanceListProps {
  requests: MaintenanceRequest[];
  onUpdateStatus: (id: string, status: MaintenanceRequest['status']) => void;
}

const priorityColors = {
  low: 'bg-muted text-muted-foreground',
  medium: 'bg-info/10 text-info',
  high: 'bg-warning/10 text-warning',
  critical: 'bg-destructive/10 text-destructive',
};

const statusIcons = {
  pending: Clock,
  in_progress: AlertCircle,
  completed: CheckCircle,
  cancelled: XCircle,
};

const statusColors = {
  pending: 'text-warning',
  in_progress: 'text-info',
  completed: 'text-success',
  cancelled: 'text-muted-foreground',
};

const MaintenanceList: React.FC<MaintenanceListProps> = ({ requests, onUpdateStatus }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="space-y-4">
      {requests.map((request, index) => {
        const StatusIcon = statusIcons[request.status];
        return (
          <div
            key={request.id}
            className="bg-card border border-border rounded-xl p-5 hover:shadow-lg transition-all duration-200 animate-slide-up"
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <StatusIcon className={cn('h-5 w-5', statusColors[request.status])} />
                  <h3 className="font-semibold text-foreground">{request.assetName}</h3>
                  <span className={cn('status-badge', priorityColors[request.priority])}>
                    {request.priority.toUpperCase()}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-3">{request.description}</p>
                <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                  <span>Asset: <span className="font-mono text-foreground">{request.assetId}</span></span>
                  <span>•</span>
                  <span>Requested by: {request.requestedBy}</span>
                  <span>•</span>
                  <span>Date: {formatDate(request.requestDate)}</span>
                  {request.completedDate && (
                    <>
                      <span>•</span>
                      <span className="text-success">Completed: {formatDate(request.completedDate)}</span>
                    </>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <select
                  value={request.status}
                  onChange={(e) => onUpdateStatus(request.id, e.target.value as MaintenanceRequest['status'])}
                  className="input-field text-sm py-1.5 px-3"
                  disabled={request.status === 'completed' || request.status === 'cancelled'}
                >
                  <option value="pending">Pending</option>
                  <option value="in_progress">In Progress</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
            </div>
          </div>
        );
      })}

      {requests.length === 0 && (
        <div className="text-center py-12">
          <CheckCircle className="h-12 w-12 text-success mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground">No maintenance requests</h3>
          <p className="text-sm text-muted-foreground">All assets are in good condition</p>
        </div>
      )}
    </div>
  );
};

export default MaintenanceList;
