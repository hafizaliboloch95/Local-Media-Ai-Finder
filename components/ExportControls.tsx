import React from 'react';
import { Directory } from '../types';

interface ExportControlsProps {
  directories: Directory[];
  isLoggedIn: boolean;
}

export const ExportControls: React.FC<ExportControlsProps> = ({ directories, isLoggedIn }) => {

  const handleExport = () => {
    if (directories.length === 0 || !isLoggedIn) return;

    const headers = ['directory_name', 'url', 'description', 'type', 'city', 'state', 'country', 'relevance_score', 'geo_accuracy', 'traffic_rank'];
    const csvRows = [
      headers.join(','),
      ...directories.map(dir => {
        const values = headers.map(header => {
          const key = header as keyof Directory;
          let value = dir[key] === null ? '' : String(dir[key]);
          if (typeof value === 'string' && value.includes(',')) {
            value = `"${value}"`;
          }
          return value;
        });
        return values.join(',');
      })
    ];
    
    const csvString = csvRows.join('\n');
    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'directories_export.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const isButtonDisabled = directories.length === 0 || !isLoggedIn;

  return (
    <div className="space-y-4">
        <h2 className="text-xl font-bold">Export</h2>
        <p className="text-sm text-text-secondary">Export the currently filtered results to a CSV file.</p>
        <button
            onClick={handleExport}
            disabled={isButtonDisabled}
            title={!isLoggedIn ? "Please log in to export results" : ""}
            className="w-full flex items-center justify-center px-4 py-2 border border-border-color text-text-primary font-semibold rounded-md hover:bg-secondary disabled:bg-gray-100 disabled:cursor-not-allowed transition-colors"
        >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
            Export as CSV
        </button>
    </div>
  );
};