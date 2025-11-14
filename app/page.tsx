// app/page.tsx
'use client';

import { useState } from 'react';
import { CSVUploader } from '@/components/csv-uploader';
import { MetricsDisplay } from '@/components/metrics-display';
import { RunningCharts } from '@/components/running-charts';
import { DataTable } from '@/components/data-table';
import { ProcessedData, RunningData } from '@/types';
import { processRunningData } from '@/lib/utils';

export default function Home() {
  const [processedData, setProcessedData] = useState<ProcessedData | null>(null);
  const [activeView, setActiveView] = useState<'overall' | string>('overall');

  const handleDataProcessed = (data: RunningData[]) => {
    const processed = processRunningData(data);
    setProcessedData(processed);
    setActiveView('overall');
  };

  if (!processedData) {
    return (
      <div className="container mx-auto py-8 space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold">CSV Runner Dashboard</h1>
          <p className="text-lg text-muted-foreground">
            Upload your running data CSV to visualize and analyze running metrics
          </p>
        </div>
        <CSVUploader onDataProcessed={handleDataProcessed} />
      </div>
    );
  }

  const people = Object.keys(processedData.byPerson);
  const currentData = activeView === 'overall' 
    ? processedData.overall 
    : processedData.byPerson[activeView];
  const currentMetrics = activeView === 'overall'
    ? processedData.metrics.overall
    : processedData.metrics.byPerson[activeView];

  return (
    <div className="container mx-auto py-8 space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-bold">CSV Runner Dashboard</h1>
        <p className="text-lg text-muted-foreground">
          Analyzing {processedData.overall.length} running records
        </p>
      </div>

      {/* View Selector */}
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => setActiveView('overall')}
          className={`px-4 py-2 rounded-lg border transition-colors ${
            activeView === 'overall'
              ? 'bg-primary text-primary-foreground border-primary'
              : 'bg-background border-border hover:bg-muted'
          }`}
        >
          Overall View
        </button>
        {people.map(person => (
          <button
            key={person}
            onClick={() => setActiveView(person)}
            className={`px-4 py-2 rounded-lg border transition-colors ${
              activeView === person
                ? 'bg-primary text-primary-foreground border-primary'
                : 'bg-background border-border hover:bg-muted'
            }`}
          >
            {person}
          </button>
        ))}
      </div>

      {/* Metrics */}
      <MetricsDisplay
        metrics={currentMetrics}
        title={activeView === 'overall' ? 'Overall Metrics' : `${activeView}'s Metrics`}
      />

      {/* Charts */}
      <RunningCharts data={processedData} />

      {/* Data Table */}
      <DataTable
        data={currentData}
        title={activeView === 'overall' ? 'All Running Data' : `${activeView}'s Running Data`}
      />

      {/* Reset Button */}
      <div className="text-center">
        <button
          onClick={() => setProcessedData(null)}
          className="px-6 py-2 border border-destructive text-destructive rounded-lg hover:bg-destructive/10 transition-colors"
        >
          Upload New Data
        </button>
      </div>
    </div>
  );
}