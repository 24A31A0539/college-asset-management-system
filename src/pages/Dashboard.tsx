import React from 'react';
import { Package, CheckCircle, AlertTriangle, Wrench, DollarSign, Clock, AlertCircle, TrendingUp } from 'lucide-react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import StatCard from '@/components/dashboard/StatCard';
import AssetChart from '@/components/dashboard/AssetChart';
import RecentActivity from '@/components/dashboard/RecentActivity';
import { getDashboardStats, mockAssetHistory } from '@/data/mockData';

const Dashboard: React.FC = () => {
  const stats = getDashboardStats();

  const statCards = [
    {
      title: 'Total Assets',
      value: stats.totalAssets,
      subtitle: 'Across all categories',
      icon: Package,
      variant: 'primary' as const,
      trend: { value: 12, isPositive: true },
    },
    {
      title: 'Available',
      value: stats.availableAssets,
      subtitle: 'Ready for assignment',
      icon: CheckCircle,
      variant: 'success' as const,
    },
    {
      title: 'Issued',
      value: stats.issuedAssets,
      subtitle: 'Currently in use',
      icon: TrendingUp,
      variant: 'info' as const,
    },
    {
      title: 'Maintenance',
      value: stats.maintenanceAssets,
      subtitle: 'Under service',
      icon: Wrench,
      variant: 'warning' as const,
    },
    {
      title: 'Damaged',
      value: stats.damagedAssets,
      subtitle: 'Needs attention',
      icon: AlertTriangle,
      variant: 'danger' as const,
    },
    {
      title: 'Total Value',
      value: `$${stats.totalValue.toLocaleString()}`,
      subtitle: 'Asset worth',
      icon: DollarSign,
      variant: 'primary' as const,
    },
    {
      title: 'Pending Requests',
      value: stats.pendingRequests,
      subtitle: 'Awaiting approval',
      icon: Clock,
      variant: 'warning' as const,
    },
    {
      title: 'Expiring Warranties',
      value: stats.expiringWarranties,
      subtitle: 'Within 30 days',
      icon: AlertCircle,
      variant: 'danger' as const,
    },
  ];

  return (
    <DashboardLayout 
      title="Dashboard" 
      subtitle={`Welcome back! Here's what's happening with your assets.`}
    >
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((stat, index) => (
          <div 
            key={stat.title} 
            className="animate-slide-up" 
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            <StatCard {...stat} />
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="mb-8">
        <AssetChart stats={stats} />
      </div>

      {/* Recent Activity */}
      <RecentActivity history={mockAssetHistory} />
    </DashboardLayout>
  );
};

export default Dashboard;
