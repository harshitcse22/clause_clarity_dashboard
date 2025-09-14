import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Clock, 
  Play, 
  Loader2, 
  CheckCircle
} from 'lucide-react';

const ReportCard = ({ template, isGenerating, progress, onGenerate }) => {
  const getTypeVariant = (type) => {
    switch (type) {
      case 'Risk Analysis': return 'risk-high';
      case 'Compliance': return 'risk-medium';
      case 'Financial': return 'risk-low';
      case 'Performance': return 'secondary';
      default: return 'secondary';
    }
  };

  return (
    <Card className="bg-gradient-card shadow-card">
      <CardHeader>
        <div className="flex items-center justify-between">
          <template.icon className="h-8 w-8 text-primary" />
          <Badge variant={getTypeVariant(template.type)}>
            {template.type}
          </Badge>
        </div>
        <CardTitle className="text-lg">{template.name}</CardTitle>
        <CardDescription>{template.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <div className="flex items-center space-x-1">
              <Clock className="h-3 w-3" />
              <span>{template.estimatedTime}</span>
            </div>
            {template.lastGenerated && (
              <span>Last: {new Date(template.lastGenerated).toLocaleDateString()}</span>
            )}
          </div>
          
          {isGenerating && (
            <div className="space-y-2">
              <Progress value={progress || 0} className="w-full" />
              <p className="text-xs text-muted-foreground text-center">
                Generating... {Math.round(progress || 0)}%
              </p>
            </div>
          )}
          
          <Button 
            onClick={onGenerate}
            disabled={isGenerating}
            className="w-full"
          >
            {isGenerating ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Play className="mr-2 h-4 w-4" />
                Generate Report
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ReportCard;