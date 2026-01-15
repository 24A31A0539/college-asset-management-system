import React, { useState } from 'react';
import { Plus, Filter } from 'lucide-react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import MaintenanceList from '@/components/maintenance/MaintenanceList';
import { mockMaintenanceRequests } from '@/data/mockData';
import { MaintenanceRequest } from '@/types/asset';
import { toast } from '@/hooks/use-toast';

const Maintenance: React.FC = () => {
  const [requests, setRequests] = useState<MaintenanceRequest[]>(mockMaintenanceRequests);
  const [statusFilter, setStatusFilter] = useState<MaintenanceRequest['status'] | 'all'>('all');

  const filteredRequests = statusFilter === 'all'
    ? requests
    : requests.filter((r) => r.status === statusFilter);

  const handleUpdateStatus = (id: string, status: MaintenanceRequest['status']) => {
    setRequests(
      requests.map((r) =>
        r.id === id
          ? {
              ...r,
              status,
              completedDate: status === 'completed' ? new Date().toISOString().split('T')[0] : undefined,
            }
          : r
      )
    );
    toast({
      title: 'Status Updated',
      description: `Maintenance request status changed to ${status.replace('_', ' ')}.`,
    });
  };

  const stats = {
    pending: requests.filter((r) => r.status === 'pending').length,
    inProgress: requests.filter((r) => r.status === 'in_progress').length,
    completed: requests.filter((r) => r.status === 'completed').length,
  };

  return (
    <DashboardLayout
      title="Maintenance Requests"
      subtitle="Track and manage asset maintenance"
    >
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-warning/10 border border-warning/20 rounded-xl p-4">
          <p className="text-2xl font-bold text-warning">{stats.pending}</p>
          <p className="text-sm text-muted-foreground">Pending</p>
        </div>
        <div className="bg-info/10 border border-info/20 rounded-xl p-4">
          <p className="text-2xl font-bold text-info">{stats.inProgress}</p>
          <p className="text-sm text-muted-foreground">In Progress</p>
        </div>
        <div className="bg-success/10 border border-success/20 rounded-xl p-4">
          <p className="text-2xl font-bold text-success">{stats.completed}</p>
          <p className="text-sm text-muted-foreground">Completed</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as MaintenanceRequest['status'] | 'all')}
            className="input-field pl-10"
          >
            <option value="all">All Requests</option>
            <option value="pending">Pending</option>
            <option value="in_progress">In Progress</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
        <button className="btn-primary">
          <Plus className="h-4 w-4" />
          New Request
        </button>
      </div>

      {/* Request List */}
      <MaintenanceList requests={filteredRequests} onUpdateStatus={handleUpdateStatus} />
    </DashboardLayout>
  );
};

export default Maintenance;
