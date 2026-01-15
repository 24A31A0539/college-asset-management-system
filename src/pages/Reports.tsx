import React from 'react';
import { FileText, Download, BarChart3, PieChart, TrendingUp, Calendar } from 'lucide-react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { toast } from '@/hooks/use-toast';

const Reports: React.FC = () => {
  const reports = [
    {
      id: '1',
      title: 'Asset Inventory Report',
      description: 'Complete list of all assets with current status and location',
      icon: FileText,
      format: ['PDF', 'CSV'],
    },
    {
      id: '2',
      title: 'Asset Utilization Report',
      description: 'Analysis of asset usage patterns and allocation efficiency',
      icon: BarChart3,
      format: ['PDF'],
    },
    {
      id: '3',
      title: 'Category Distribution',
      description: 'Breakdown of assets by category with value analysis',
      icon: PieChart,
      format: ['PDF', 'CSV'],
    },
    {
      id: '4',
      title: 'Maintenance Summary',
      description: 'Overview of maintenance requests and completion rates',
      icon: TrendingUp,
      format: ['PDF'],
    },
    {
      id: '5',
      title: 'Monthly Activity Report',
      description: 'Asset movements, assignments, and returns for the month',
      icon: Calendar,
      format: ['PDF', 'CSV'],
    },
  ];

  const handleDownload = (title: string, format: string) => {
    toast({
      title: 'Download Started',
      description: `Generating ${title} in ${format} format...`,
    });
  };

  return (
    <DashboardLayout
      title="Reports"
      subtitle="Generate and download asset reports"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reports.map((report, index) => (
          <div
            key={report.id}
            className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all duration-200 animate-slide-up"
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <report.icon className="h-6 w-6" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-foreground mb-1">{report.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{report.description}</p>
                <div className="flex gap-2">
                  {report.format.map((format) => (
                    <button
                      key={format}
                      onClick={() => handleDownload(report.title, format)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border text-sm font-medium hover:bg-muted transition-colors"
                    >
                      <Download className="h-3.5 w-3.5" />
                      {format}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
};

export default Reports;
