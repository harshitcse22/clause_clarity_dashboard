import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileSpreadsheet, Download, Calendar, BarChart3, TrendingUp, Activity } from 'lucide-react';
import ReportCard from '@/components/reports/ReportCard';
import RecentReports from '@/components/reports/RecentReports';
import { useToast } from '@/hooks/use-toast';

const Reports = () => {
  const [generatingReports, setGeneratingReports] = useState({});
  const [generationProgress, setGenerationProgress] = useState({});
  const { toast } = useToast();

  const handleGenerateReport = async (templateId) => {
    setGeneratingReports(prev => ({ ...prev, [templateId]: true }));
    setGenerationProgress(prev => ({ ...prev, [templateId]: 0 }));

    // Simulate report generation with progress
    const interval = setInterval(() => {
      setGenerationProgress(prev => {
        const currentProgress = prev[templateId] || 0;
        if (currentProgress >= 100) {
          clearInterval(interval);
          setGeneratingReports(prevGen => ({ ...prevGen, [templateId]: false }));
          
          // Show success toast
          toast({
            title: "Report Generated",
            description: "Your report has been generated successfully.",
          });
          
          return prev;
        }
        return { ...prev, [templateId]: Math.min(currentProgress + Math.random() * 15, 100) };
      });
    }, 300);

    // Cleanup after completion
    setTimeout(() => {
      clearInterval(interval);
      setGeneratingReports(prev => ({ ...prev, [templateId]: false }));
      setGenerationProgress(prev => ({ ...prev, [templateId]: 0 }));
    }, 8000);
  };

  const reportTemplates = [
    {
      id: 'risk-assessment',
      name: 'Risk Assessment Report',
      description: 'Comprehensive risk analysis across all active contracts',
      type: 'Risk Analysis',
      lastGenerated: '2024-01-15',
      estimatedTime: '2-3 minutes',
      icon: TrendingUp,
    },
    {
      id: 'compliance-summary',
      name: 'Compliance Summary',
      description: 'Regulatory compliance status and recommendations',
      type: 'Compliance',
      lastGenerated: '2024-01-14',
      estimatedTime: '1-2 minutes',
      icon: FileSpreadsheet,
    },
    {
      id: 'contract-lifecycle',
      name: 'Contract Lifecycle Dashboard',
      description: 'Contract status, renewals, and critical dates dashboard',
      type: 'Lifecycle',
      lastGenerated: '2024-01-13',
      estimatedTime: '3-4 minutes',
      icon: Calendar,
    },
    {
      id: 'financial-exposure',
      name: 'Financial Exposure Analysis',
      description: 'Financial obligations, payment terms, and financial risk exposure',
      type: 'Financial',
      estimatedTime: '2-3 minutes',
      icon: Activity,
    },
    {
      id: 'performance-metrics',
      name: 'Performance Metrics',
      description: 'Contract performance indicators and KPI analysis',
      type: 'Performance',
      lastGenerated: '2024-01-12',
      estimatedTime: '1-2 minutes',
      icon: BarChart3,
    },
    {
      id: 'vendor-analysis',
      name: 'Vendor Analysis Report',
      description: 'Vendor performance, SLA performance, and relationship analysis',
      type: 'Vendor',
      estimatedTime: '3-4 minutes',
      icon: BarChart3
    }
  ];

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Reports</h1>
        <p className="text-muted-foreground">
          Generate comprehensive contract analytics and export detailed summaries.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card className="bg-gradient-card shadow-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Reports Generated</CardTitle>
            <FileSpreadsheet className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24</div>
            <p className="text-xs text-muted-foreground">
              This month
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-card shadow-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Most Popular</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Risk Assessment</div>
            <p className="text-xs text-muted-foreground">
              Generated 8 times
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-card shadow-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Downloads</CardTitle>
            <Download className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">156</div>
            <p className="text-xs text-muted-foreground">
              All time
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Report Templates Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Available Reports</h2>
          <div className="text-sm text-muted-foreground">
            {reportTemplates.length} report templates
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reportTemplates.map((template) => (
            <ReportCard
              key={template.id}
              template={template}
              isGenerating={generatingReports[template.id]}
              progress={generationProgress[template.id]}
              onGenerate={() => handleGenerateReport(template.id)}
            />
          ))}
        </div>
      </div>

      {/* Recent Reports */}
      <RecentReports />

      {/* Export Options */}
      <Card className="bg-gradient-card shadow-card">
        <CardHeader>
          <CardTitle>Bulk Export Options</CardTitle>
          <CardDescription>
            Export multiple reports or create custom report packages
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Button variant="outline" className="w-full justify-start">
                <Download className="mr-2 h-4 w-4" />
                Export All Risk Reports
              </Button>
              <p className="text-xs text-muted-foreground">
                Combined risk assessment and compliance reports
              </p>
            </div>
            <div className="space-y-2">
              <Button variant="outline" className="w-full justify-start">
                <Calendar className="mr-2 h-4 w-4" />
                Monthly Executive Package
              </Button>
              <p className="text-xs text-muted-foreground">
                Executive summary with key metrics and trends
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Reports;