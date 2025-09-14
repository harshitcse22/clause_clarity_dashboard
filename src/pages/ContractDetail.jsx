import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  ArrowLeft, 
  Calendar, 
  Users, 
  AlertTriangle, 
  Shield, 
  FileText,
  TrendingUp,
  Eye
} from 'lucide-react';
import { cn } from '@/lib/utils';

const ContractDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [contract, setContract] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [evidenceOpen, setEvidenceOpen] = useState(false);

  useEffect(() => {
    const fetchContractDetail = async () => {
      try {
        const response = await fetch('/contract-details.json');
        if (!response.ok) {
          throw new Error('Failed to fetch contract details');
        }
        const data = await response.json();
        const contractDetail = data[id];
        
        if (!contractDetail) {
          throw new Error('Contract not found');
        }
        
        setContract(contractDetail);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchContractDetail();
    }
  }, [id]);

  const getRiskVariant = (risk) => {
    switch (risk) {
      case 'Low': return 'risk-low';
      case 'Medium': return 'risk-medium';
      case 'High': return 'risk-high';
      default: return 'secondary';
    }
  };

  const getStatusVariant = (status) => {
    switch (status) {
      case 'Active': return 'status-active';
      case 'Expired': return 'status-expired';
      case 'Renewal Due': return 'status-renewal-due';
      default: return 'secondary';
    }
  };

  const getInsightIcon = (risk) => {
    switch (risk) {
      case 'High': return <AlertTriangle className="h-4 w-4" />;
      case 'Medium': return <TrendingUp className="h-4 w-4" />;
      case 'Low': return <Shield className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          Loading contract details...
        </div>
      </div>
    );
  }

  if (error || !contract) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center space-y-4">
          <h2 className="text-2xl font-bold">Contract Not Found</h2>
          <p className="text-muted-foreground">{error}</p>
          <Button onClick={() => navigate('/dashboard')}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Button
          variant="outline"
          onClick={() => navigate('/dashboard')}
          className="shrink-0"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{contract.name}</h1>
          <p className="text-muted-foreground">Contract Details & AI Analysis</p>
        </div>
      </div>

      {/* Metadata Card */}
      <Card className="bg-gradient-card shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <FileText className="h-5 w-5" />
            <span>Contract Overview</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Users className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">Parties</span>
              </div>
              <p className="text-sm">{contract.parties}</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">Start Date</span>
              </div>
              <p className="text-sm">{new Date(contract.start).toLocaleDateString()}</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">Expiry Date</span>
              </div>
              <p className="text-sm">{new Date(contract.expiry).toLocaleDateString()}</p>
            </div>
            <div className="space-y-2">
              <span className="text-sm font-medium">Status & Risk</span>
              <div className="flex flex-col space-y-1">
                <Badge variant={getStatusVariant(contract.status)}>
                  {contract.status}
                </Badge>
                <Badge variant={getRiskVariant(contract.risk)}>
                  {contract.risk} Risk
                </Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Clauses Section */}
          <Card className="bg-gradient-card shadow-card">
            <CardHeader>
              <CardTitle>Key Clauses</CardTitle>
              <CardDescription>
                AI-extracted contract clauses with confidence scores
              </CardDescription>
            </CardHeader>
            <CardContent>
              {contract.clauses.map((clause, index) => (
                <div key={index} className="border-b last:border-0 pb-4 last:pb-0 mb-4 last:mb-0">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">{clause.title}</h4>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs text-muted-foreground">
                        {Math.round(clause.confidence * 100)}% confidence
                      </span>
                      <Progress value={clause.confidence * 100} className="w-16" />
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">{clause.summary}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* AI Insights Section */}
          <Card className="bg-gradient-card shadow-card">
            <CardHeader>
              <CardTitle>AI Risk Insights</CardTitle>
              <CardDescription>
                Automated risk assessment and recommendations
              </CardDescription>
            </CardHeader>
            <CardContent>
              {contract.insights.map((insight, index) => (
                <div key={index} className="border-b last:border-0 pb-4 last:pb-0 mb-4 last:mb-0">
                  <div className="flex items-start space-x-3">
                    {getInsightIcon(insight.risk)}
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <Badge variant={getRiskVariant(insight.risk)}>
                          {insight.risk} Risk
                        </Badge>
                      </div>
                      <p className="text-sm">{insight.message}</p>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Evidence Panel */}
        <div className="space-y-8">
          <Card className="bg-gradient-card shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Eye className="h-5 w-5" />
                <span>Evidence</span>
              </CardTitle>
              <CardDescription>
                Supporting text snippets from the contract
              </CardDescription>
            </CardHeader>
            <CardContent>
              {contract.evidence.map((item, index) => (
                <div key={index} className="border-b last:border-0 pb-4 last:pb-0 mb-4 last:mb-0">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">{item.source}</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs text-muted-foreground">
                        {Math.round(item.relevance * 100)}%
                      </span>
                      <Progress value={item.relevance * 100} className="w-12" />
                    </div>
                  </div>
                  <blockquote className="text-sm text-muted-foreground italic border-l-2 border-muted pl-3">
                    "{item.snippet}"
                  </blockquote>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ContractDetail;