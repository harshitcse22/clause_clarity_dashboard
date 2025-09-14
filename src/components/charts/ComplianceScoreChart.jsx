import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const data = [
  { category: 'Data Privacy', score: 85, target: 90 },
  { category: 'Financial Terms', score: 92, target: 85 },
  { category: 'Liability', score: 78, target: 80 },
  { category: 'Termination', score: 88, target: 85 },
  { category: 'IP Rights', score: 95, target: 90 }
];

const ComplianceScoreChart = () => {
  return (
    <Card className="bg-gradient-card shadow-card">
      <CardHeader>
        <CardTitle>Compliance Scores</CardTitle>
        <CardDescription>
          Contract compliance by category
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="category" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="score" fill="#8884d8" name="Current Score" />
            <Bar dataKey="target" fill="#82ca9d" name="Target Score" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export default ComplianceScoreChart;