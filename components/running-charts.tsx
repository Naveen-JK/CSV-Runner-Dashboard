// components/running-charts.tsx
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ProcessedData } from '@/types';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

interface RunningChartsProps {
  data: ProcessedData;
}

export function RunningCharts({ data }: RunningChartsProps) {
  // Prepare data for overall trend chart
  const trendData = data.overall
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .map(item => ({
      date: new Date(item.date).toLocaleDateString(),
      miles: item.miles,
      person: item.person,
    }));

  // Prepare data for person comparison chart
  const personTotals = Object.entries(data.metrics.byPerson).map(([person, metrics]) => ({
    person,
    totalMiles: metrics.total,
    averageMiles: metrics.average,
    runCount: metrics.count,
  }));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Running Trend Over Time</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="miles" stroke="#8884d8" name="Miles Run" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Person Comparison</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={personTotals}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="person" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="totalMiles" fill="#82ca9d" name="Total Miles" />
              <Bar dataKey="averageMiles" fill="#8884d8" name="Average Miles" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}