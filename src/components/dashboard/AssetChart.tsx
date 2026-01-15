import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from 'recharts';
import { DashboardStats } from '@/types/asset';

interface AssetChartProps {
  stats: DashboardStats;
}

const AssetChart: React.FC<AssetChartProps> = ({ stats }) => {
  const pieData = [
    { name: 'Available', value: stats.availableAssets, color: 'hsl(142, 76%, 36%)' },
    { name: 'Issued', value: stats.issuedAssets, color: 'hsl(199, 89%, 48%)' },
    { name: 'Maintenance', value: stats.maintenanceAssets, color: 'hsl(38, 92%, 50%)' },
    { name: 'Damaged', value: stats.damagedAssets, color: 'hsl(0, 84%, 60%)' },
  ];

  const barData = [
    { name: 'Computers', available: 3, issued: 2, maintenance: 0, damaged: 1 },
    { name: 'Projectors', available: 1, issued: 2, maintenance: 0, damaged: 0 },
    { name: 'Lab Equip', available: 2, issued: 0, maintenance: 1, damaged: 0 },
    { name: 'Furniture', available: 4, issued: 1, maintenance: 0, damaged: 0 },
    { name: 'Software', available: 1, issued: 3, maintenance: 0, damaged: 0 },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Pie Chart */}
      <div className="bg-card border border-border rounded-xl p-6 animate-slide-up">
        <h3 className="text-lg font-semibold text-foreground mb-4">Asset Status Distribution</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={4}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px',
                }}
              />
              <Legend
                verticalAlign="bottom"
                height={36}
                formatter={(value) => (
                  <span className="text-sm text-muted-foreground">{value}</span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bar Chart */}
      <div className="bg-card border border-border rounded-xl p-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
        <h3 className="text-lg font-semibold text-foreground mb-4">Assets by Category</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData} barGap={2}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis 
                dataKey="name" 
                tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
                axisLine={{ stroke: 'hsl(var(--border))' }}
              />
              <YAxis 
                tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
                axisLine={{ stroke: 'hsl(var(--border))' }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px',
                }}
              />
              <Bar dataKey="available" fill="hsl(142, 76%, 36%)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="issued" fill="hsl(199, 89%, 48%)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="maintenance" fill="hsl(38, 92%, 50%)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="damaged" fill="hsl(0, 84%, 60%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default AssetChart;
