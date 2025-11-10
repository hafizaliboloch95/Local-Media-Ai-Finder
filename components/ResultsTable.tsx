import React from 'react';
import { Directory } from '../types';

interface ResultsTableProps {
  directories: Directory[];
  isLoading: boolean;
  error: string | null;
  currentPage: number;
  totalPages: number;
  setCurrentPage: (page: number) => void;
}

const TableSkeleton: React.FC = () => (
    <div className="space-y-2 animate-pulse">
        {[...Array(5)].map((_, i) => (
            <div key={i} className="h-10 bg-gray-200 rounded-md w-full"></div>
        ))}
    </div>
);

export const ResultsTable: React.FC<ResultsTableProps> = ({ directories, isLoading, error, currentPage, totalPages, setCurrentPage }) => {
  
  if (isLoading) {
    return <TableSkeleton />;
  }
  
  if (error) {
    // Error is displayed at the app level
    return null;
  }

  if (directories.length === 0) {
    return <p className="text-center text-text-secondary py-8">No results match the current filters.</p>;
  }

  const handlePrevPage = () => setCurrentPage(Math.max(1, currentPage - 1));
  const handleNextPage = () => setCurrentPage(Math.min(totalPages, currentPage + 1));


  return (
    <div className="space-y-4">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-border-color">
          <thead className="bg-secondary">
            <tr>
              {['Name', 'Type', 'Location', 'Traffic Rank', 'URL'].map(header => (
                <th key={header} scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-border-color">
            {directories.map((dir, index) => (
              <tr key={`${dir.url}-${index}`} className="hover:bg-secondary transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-text-primary">{dir.directory_name}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                    {dir.type}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-text-secondary">
                  {[dir.city, dir.state, dir.country].filter(Boolean).join(', ')}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-text-secondary">
                  {dir.traffic_rank ? dir.traffic_rank.toLocaleString() : 'N/A'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <a href={dir.url} target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary-hover hover:underline">
                    Visit Site
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {totalPages > 1 && (
        <div className="flex justify-between items-center pt-4">
            <button onClick={handlePrevPage} disabled={currentPage === 1} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50">
                Previous
            </button>
            <span className="text-sm text-text-secondary">
                Page {currentPage} of {totalPages}
            </span>
            <button onClick={handleNextPage} disabled={currentPage === totalPages} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50">
                Next
            </button>
        </div>
      )}
    </div>
  );
};
