import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AlertTriangle, TrendingUp, Shield, ArrowRight } from 'lucide-react';

const recommendations = [
  {
    id: 'rec-001',
    title: 'Update Data Processing Clauses',
    description: 'Several contracts need GDPR compliance updates for data processing terms.',
    category: 'Compliance',
    impact: 'High',
    action: 'Review and update 5 contracts by end of month'
  },
  {
    id: 'rec-002',
    title: 'Liability Cap Review',
    description: 'Three contracts exceed recommended liability limits based on industry standards.',
    category: 'Risk',
    impact: 'Medium',
    action: 'Negotiate liability caps in upcoming renewals'
  },
  {
    id: 'rec-003',
    title: 'Auto-Renewal Optimization',
    description: 'Unfavorable auto-renewal terms detected in multiple vendor contracts.',
    category: 'Financial',
    impact: 'Medium',
    action: 'Renegotiate terms before next renewal cycle'
  }
];

const RecommendationCard = () => {
  const getImpactVariant = (impact) => {
    switch (impact) {
      case 'High': return 'risk-high';
      case 'Medium': return 'risk-medium';
      case 'Low': return 'risk-low';
      default: return 'secondary';
    }
  };

  const getImpactIcon = (impact) => {
    switch (impact) {
      case 'High': return <AlertTriangle className="h-4 w-4" />;
      case 'Medium': return <TrendingUp className="h-4 w-4" />;
      case 'Low': return <Shield className="h-4 w-4" />;
      default: return <Shield className="h-4 w-4" />;
    }
  };

  return (
    <Card className="bg-gradient-card shadow-card">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <TrendingUp className="h-5 w-5" />
          <span>AI Recommendations</span>
        </CardTitle>
        <CardDescription>
          Automated suggestions to optimize your contract portfolio
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recommendations.map((rec) => (
            <div key={rec.id} className="border rounded-lg p-4 space-y-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-2">
                  {getImpactIcon(rec.impact)}
                  <h4 className="font-medium">{rec.title}</h4>
                </div>
                <Badge variant={getImpactVariant(rec.impact)}>
                  {rec.impact}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">{rec.description}</p>
              <div className="flex items-center justify-between">
                <Badge variant="outline">{rec.category}</Badge>
                <Button variant="ghost" size="sm">
                  <ArrowRight className="h-3 w-3" />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground font-medium">
                Action: {rec.action}
              </p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default RecommendationCard;