import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const data = [
  { month: 'Jan', newContracts: 12, renewals: 8, expirations: 3 },
  { month: 'Feb', newContracts: 15, renewals: 6, expirations: 5 },
  { month: 'Mar', newContracts: 18, renewals: 10, expirations: 4 },
  { month: 'Apr', newContracts: 14, renewals: 12, expirations: 7 },
  { month: 'May', newContracts: 20, renewals: 9, expirations: 6 },
  { month: 'Jun', newContracts: 16, renewals: 11, expirations: 8 }
];

const ContractTrendsChart = () => {
  return (
    <Card className="bg-gradient-card shadow-card">
      <CardHeader>
        <CardTitle>Contract Trends</CardTitle>
        <CardDescription>
          Monthly contract activity overview
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="newContracts" stroke="#8884d8" name="New Contracts" />
            <Line type="monotone" dataKey="renewals" stroke="#82ca9d" name="Renewals" />
            <Line type="monotone" dataKey="expirations" stroke="#ffc658" name="Expirations" />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export default ContractTrendsChart;