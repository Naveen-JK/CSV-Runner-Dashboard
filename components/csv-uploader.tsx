// components/csv-uploader.tsx
'use client';

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { validateCSVData } from '@/lib/validators';
import { RunningData } from '@/types';

interface CSVUploaderProps {
  onDataProcessed: (data: RunningData[]) => void;
}

export function CSVUploader({ onDataProcessed }: CSVUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      const validation = validateCSVData(text);
      
      if (validation.isValid && validation.data) {
        setErrors([]);
        onDataProcessed(validation.data);
      } else {
        setErrors(validation.errors);
      }
    };
    reader.readAsText(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = Array.from(e.dataTransfer.files);
    const csvFile = files.find(file => file.type === 'text/csv' || file.name.endsWith('.csv'));
    
    if (csvFile) {
      handleFile(csvFile);
    } else {
      setErrors(['Please drop a CSV file']);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFile(file);
    }
  };

  const loadSampleData = async () => {
    try {
      const response = await fetch('/sample-data.csv');
      const text = await response.text();
      const validation = validateCSVData(text);
      
      if (validation.isValid && validation.data) {
        setErrors([]);
        onDataProcessed(validation.data);
      }
    } catch (error) {
      setErrors(['Failed to load sample data']);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Upload Running Data CSV</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div
          className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
            isDragging ? 'border-primary bg-primary/10' : 'border-gray-300'
          }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv"
            onChange={handleFileInput}
            className="hidden"
          />
          <div className="space-y-2">
            <p className="text-lg font-medium">Drop your CSV file here or click to browse</p>
            <p className="text-sm text-gray-500">
              Expected columns: date, person, miles run
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          <Button onClick={loadSampleData} variant="outline">
            Load Sample Data
          </Button>
        </div>

        {errors.length > 0 && (
          <div className="bg-destructive/10 border border-destructive rounded-lg p-4">
            <h4 className="font-medium text-destructive mb-2">Validation Errors:</h4>
            <ul className="list-disc list-inside space-y-1">
              {errors.map((error, index) => (
                <li key={index} className="text-sm text-destructive">{error}</li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}