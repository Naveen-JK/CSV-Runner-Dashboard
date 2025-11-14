// types/index.ts
export interface RunningData {
  date: string;
  person: string;
  miles: number;
}

export interface Metrics {
  average: number;
  min: number;
  max: number;
  total: number;
  count: number;
}

export interface ProcessedData {
  overall: RunningData[];
  byPerson: Record<string, RunningData[]>;
  metrics: {
    overall: Metrics;
    byPerson: Record<string, Metrics>;
  };
}

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
  data?: RunningData[];
}