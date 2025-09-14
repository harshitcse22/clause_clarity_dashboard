import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Download, Eye, FileText, Calendar, Clock } from 'lucide-react';

const recentReports = [
  {
    id: 'rpt-001',
    name: 'Risk Assessment Report',
    type: 'risk',
    generatedAt: '2024-01-15T10:30:00Z',
    size: '2.4 MB',
    status: 'completed'
  },
  {
    id: 'rpt-002',
    name: 'Compliance Summary',
    type: 'compliance',
    generatedAt: '2024-01-14T15:45:00Z',
    size: '1.8 MB',
    status: 'completed'
  },
  {
    id: 'rpt-003',
    name: 'Financial Exposure Analysis',
    type: 'financial',
    generatedAt: '2024-01-13T09:15:00Z',
    size: '3.2 MB',
    status: 'completed'
  },
  {
    id: 'rpt-004',
    name: 'Operational Review',
    type: 'operational',
    generatedAt: '2024-01-12T14:20:00Z',
    size: '1.5 MB',
    status: 'completed'
  }
];

const RecentReports = () => {
  const getTypeVariant = (type) => {
    switch (type) {
      case 'risk': return 'risk-high';
      case 'compliance': return 'risk-medium';
      case 'financial': return 'risk-low';
      case 'operational': return 'secondary';
      default: return 'secondary';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays}d ago`;
    
    return date.toLocaleDateString();
  };

  const handleDownload = (reportId, reportName) => {
    // Simulate download
    const element = document.createElement('a');
    element.setAttribute('href', '#');
    element.setAttribute('download', `${reportName.replace(/\s+/g, '_')}_${reportId}.pdf`);
    element.style.display = 'none';
    document.body.appendChild(element);
    // In a real app, this would trigger the actual download
    console.log(`Downloading report: ${reportName}`);
    document.body.removeChild(element);
  };

  return (
    <Card className="bg-gradient-card shadow-card">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Clock className="h-5 w-5" />
          <span>Recent Reports</span>
        </CardTitle>
        <CardDescription>
          Previously generated reports available for download
        </CardDescription>
      </CardHeader>
      <CardContent>
        {recentReports.length === 0 ? (
          <div className="text-center py-8">
            <FileText className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No Recent Reports</h3>
            <p className="text-muted-foreground">
              Generate your first report to see it here
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {recentReports.map((report) => (
              <div key={report.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-4">
                  <FileText className="h-8 w-8 text-muted-foreground" />
                  <div>
                    <div className="flex items-center space-x-2">
                      <h4 className="font-medium">{report.name}</h4>
                      <Badge variant={getTypeVariant(report.type)}>
                        {report.type}
                      </Badge>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <span className="flex items-center space-x-1">
                        <Calendar className="h-3 w-3" />
                        <span>{formatDate(report.generatedAt)}</span>
                      </span>
                      <span>{report.size}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => console.log(`Viewing report: ${report.name}`)}
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => handleDownload(report.id, report.name)}
                  >
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default RecentReports;