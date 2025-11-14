# CSV Runner Dashboard

A Next.js application for uploading and analyzing running data from CSV files. Users can upload CSV files containing running data (date, person, miles run) and view comprehensive visualizations and summary metrics.

## Project Overview

This project addresses the FSD Intern Assignment requirements by building a complete CSV analysis dashboard. The application:

- Parses and validates CSV files with specific column requirements
- Provides overall and per-person views of the data
- Displays key metrics (average, min, max, total miles, run count)
- Includes meaningful charts for data visualization
- Handles various error cases and provides user feedback

## Live Demo

Visit [http://localhost:3000](http://localhost:3000) after running the development server to see the application in action.

## Assumptions

1. **CSV Format**: CSV files must have headers "date", "person", and "miles run" (case-insensitive)
2. **Date Format**: Dates are treated as strings for simplicity; no specific date validation beyond presence
3. **Miles Validation**: Miles must be positive numbers
4. **File Size**: No explicit file size limits, but very large files may impact performance
5. **Browser Support**: Modern browsers with FileReader API support
6. **Data Types**: All data is processed in-memory; no persistence between sessions

## Prerequisites

- **Node.js** 18.0 or higher
- **npm** or **yarn** package manager
- Modern web browser with JavaScript enabled

## Setup

### 1. Clone or Download the Project

```bash
# If using git
git clone <repository-url>
cd csv-runner-dashboard

# Or create the directory structure manually
mkdir csv-runner-dashboard
cd csv-runner-dashboard