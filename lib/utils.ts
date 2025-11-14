// lib/utils.ts
import { RunningData, Metrics, ProcessedData } from '@/types';

export function processRunningData(data: RunningData[]): ProcessedData {
  // Group by person
  const byPerson: Record<string, RunningData[]> = {};
  data.forEach(item => {
    if (!byPerson[item.person]) {
      byPerson[item.person] = [];
    }
    byPerson[item.person].push(item);
  });

  // Calculate overall metrics
  const overallMetrics = calculateMetrics(data);

  // Calculate per-person metrics
  const personMetrics: Record<string, Metrics> = {};
  Object.keys(byPerson).forEach(person => {
    personMetrics[person] = calculateMetrics(byPerson[person]);
  });

  return {
    overall: data,
    byPerson,
    metrics: {
      overall: overallMetrics,
      byPerson: personMetrics
    }
  };
}

function calculateMetrics(data: RunningData[]): Metrics {
  if (data.length === 0) {
    return { average: 0, min: 0, max: 0, total: 0, count: 0 };
  }

  const miles = data.map(d => d.miles);
  const total = miles.reduce((sum, m) => sum + m, 0);
  const average = total / miles.length;
  const min = Math.min(...miles);
  const max = Math.max(...miles);

  return {
    average: parseFloat(average.toFixed(2)),
    min: parseFloat(min.toFixed(2)),
    max: parseFloat(max.toFixed(2)),
    total: parseFloat(total.toFixed(2)),
    count: miles.length
  };
}

// UI utility functions
export function cn(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(' ');
}