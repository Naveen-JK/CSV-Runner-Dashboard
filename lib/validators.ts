// lib/validators.ts
import { RunningData, ValidationResult } from '@/types';

export function validateCSVData(csvText: string): ValidationResult {
  const errors: string[] = [];
  const data: RunningData[] = [];

  // Basic CSV parsing
  const lines = csvText.trim().split('\n');
  
  if (lines.length < 2) {
    return { isValid: false, errors: ['CSV must have at least a header and one data row'] };
  }

  // Validate headers
  const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
  const expectedHeaders = ['date', 'person', 'miles run'];
  const normalizedExpected = expectedHeaders.map(h => h.toLowerCase());

  const missingHeaders = normalizedExpected.filter(h => !headers.includes(h));
  if (missingHeaders.length > 0) {
    errors.push(`Missing required headers: ${missingHeaders.join(', ')}`);
  }

  // Parse data rows
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    const values = line.split(',').map(v => v.trim());
    
    if (values.length !== 3) {
      errors.push(`Row ${i}: Expected 3 columns, found ${values.length}`);
      continue;
    }

    const [date, person, milesStr] = values;

    // Validate date
    if (!date) {
      errors.push(`Row ${i}: Date is required`);
      continue;
    }

    // Validate person
    if (!person) {
      errors.push(`Row ${i}: Person name is required`);
      continue;
    }

    // Validate miles
    const miles = parseFloat(milesStr);
    if (isNaN(miles) || miles < 0) {
      errors.push(`Row ${i}: Miles must be a positive number`);
      continue;
    }

    data.push({
      date,
      person,
      miles
    });
  }

  return {
    isValid: errors.length === 0,
    errors,
    data: errors.length === 0 ? data : undefined
  };
}