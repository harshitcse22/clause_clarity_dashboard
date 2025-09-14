import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart3, TrendingUp, AlertTriangle, Shield, Target, Activity } from 'lucide-react';
import RiskDistributionChart from '@/components/charts/RiskDistributionChart';
import ContractTrendsChart from '@/components/charts/ContractTrendsChart';
import ComplianceScoreChart from '@/components/charts/ComplianceScoreChart';
import RecommendationCard from '@/components/insights/RecommendationCard';

const Insights = () => {
  const [insightsData, setInsightsData] = useState({
    riskScore: 75,
    complianceRate: 94,
    activeIssues: 8,
    trendDirection: 'up'
  });

  // Simulate data loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setInsightsData({
        riskScore: 75,
        complianceRate: 94,
        activeIssues: 8,
        trendDirection: 'up'
      });
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Contract Insights</h1>
        <p className="text-muted-foreground">
          AI-powered analytics and risk assessment across your contract portfolio.
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-gradient-card shadow-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Portfolio Risk Score</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{insightsData.riskScore}/100</div>
            <p className="text-xs text-muted-foreground">
              {insightsData.riskScore >= 80 ? 'Excellent' : insightsData.riskScore >= 60 ? 'Good' : 'Needs Attention'}
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-card shadow-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Compliance Rate</CardTitle>
            <Target className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">{insightsData.complianceRate}%</div>
            <p className="text-xs text-muted-foreground">
              Above industry average
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-card shadow-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Issues</CardTitle>
            <AlertTriangle className="h-4 w-4 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-warning">{insightsData.activeIssues}</div>
            <p className="text-xs text-muted-foreground">
              Requiring attention
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-card shadow-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Trend Analysis</CardTitle>
            <Activity className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-4 w-4 text-success" />
              <span className="text-2xl font-bold text-success">+12%</span>
            </div>
            <p className="text-xs text-muted-foreground">
              Risk improvement this quarter
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        <RiskDistributionChart />
        <ContractTrendsChart />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ComplianceScoreChart />
        </div>
        <div>
          <RecommendationCard />
        </div>
      </div>

      {/* Additional Insights */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="bg-gradient-card shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5 text-warning" />
              <span>Risk Hotspots</span>
            </CardTitle>
            <CardDescription>
              Areas requiring immediate attention
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div>
                  <p className="font-medium">Liability Caps</p>
                  <p className="text-sm text-muted-foreground">3 contracts exceed recommended limits</p>
                </div>
                <AlertTriangle className="h-4 w-4 text-warning" />
              </div>
              <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div>
                  <p className="font-medium">Data Processing</p>
                  <p className="text-sm text-muted-foreground">2 contracts need GDPR updates</p>
                </div>
                <AlertTriangle className="h-4 w-4 text-warning" />
              </div>
              <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div>
                  <p className="font-medium">Auto-Renewal Terms</p>
                  <p className="text-sm text-muted-foreground">5 contracts have unfavorable terms</p>
                </div>
                <AlertTriangle className="h-4 w-4 text-warning" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-card shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5 text-success" />
              <span>Performance Highlights</span>
            </CardTitle>
            <CardDescription>
              Portfolio strengths and achievements
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div>
                  <p className="font-medium">Contract Standardization</p>
                  <p className="text-sm text-muted-foreground">92% use approved templates</p>
                </div>
                <span className="text-lg font-bold text-success">92%</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div>
                  <p className="font-medium">SLA Compliance</p>
                  <p className="text-sm text-muted-foreground">All active contracts meet requirements</p>
                </div>
                <span className="text-lg font-bold text-success">100%</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div>
                  <p className="font-medium">Payment Terms</p>
                  <p className="text-sm text-muted-foreground">Average payment period optimized</p>
                </div>
                <span className="text-lg font-bold text-primary">28d</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Insights;