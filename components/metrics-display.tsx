// components/metrics-display.tsx
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Metrics } from '@/types';

interface MetricsDisplayProps {
  metrics: Metrics;
  title: string;
}

export function MetricsDisplay({ metrics, title }: MetricsDisplayProps) {
  const statCards = [
    { label: 'Average Miles', value: metrics.average, unit: 'mi' },
    { label: 'Minimum Miles', value: metrics.min, unit: 'mi' },
    { label: 'Maximum Miles', value: metrics.max, unit: 'mi' },
    { label: 'Total Miles', value: metrics.total, unit: 'mi' },
    { label: 'Total Runs', value: metrics.count, unit: '' },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {statCards.map((stat, index) => (
            <div key={index} className="text-center p-4 bg-muted rounded-lg">
              <div className="text-2xl font-bold text-primary">
                {stat.value.toLocaleString()}
                {stat.unit && <span className="text-sm ml-1">{stat.unit}</span>}
              </div>
              <div className="text-sm text-muted-foreground mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}