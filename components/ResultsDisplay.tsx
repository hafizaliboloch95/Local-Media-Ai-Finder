import React, { useState, useEffect, useMemo } from 'react';
import { Directory, GroundingChunk } from '../types';
import { SourceLink } from './SourceLink';
import { DirectoryCard } from './DirectoryCard';
import { FilterControls } from './FilterControls';

interface ResultsDisplayProps {
  isLoading: boolean;
  error: string | null;
  directories: Directory[];
  sources: GroundingChunk[];
}

const DirectoryCardSkeleton: React.FC = () => (
    <div className="bg-white dark:bg-dark-card border border-gray-200 dark:border-dark-border rounded-lg shadow-sm p-4">
        <div className="h-5 bg-gray-300 dark:bg-gray-700 rounded w-3/4 mb-2"></div>
        <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-1/2 mb-4"></div>
        <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-full mb-1"></div>
        <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-5/6 mb-4"></div>
        <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-200 dark:border-gray-700/50">
            <div className="h-5 bg-gray-300 dark:bg-gray-700 rounded-full w-24"></div>
            <div className="h-5 bg-gray-300 dark:bg-gray-700 rounded w-1/2"></div>
        </div>
    </div>
);


export const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ isLoading, error, directories, sources }) => {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [sortBy, setSortBy] = useState<string>('relevance_score');
  // FIX: Add trafficFilter state to align with FilterControls props.
  const [trafficFilter, setTrafficFilter] = useState<number>(1000000);

  const filteredAndSortedDirectories = useMemo(() => {
    let result = [...directories];

    if (activeFilter !== 'All') {
      result = result.filter(d => d.type === activeFilter);
    }
    
    // FIX: Implement traffic filtering logic.
    result = result.filter(dir => dir.traffic_rank === null || dir.traffic_rank <= trafficFilter);
    
    result.sort((a, b) => {
      if (sortBy === 'relevance_score') {
        return b.relevance_score - a.relevance_score;
      }
      if (sortBy === 'geo_accuracy') {
        return b.geo_accuracy - a.geo_accuracy;
      }
      if (sortBy === 'directory_name') {
        return a.directory_name.localeCompare(b.directory_name);
      }
      return 0;
    });

    return result;
  }, [directories, activeFilter, sortBy, trafficFilter]);
  
  // Reset filters when a new search is performed
  useEffect(() => {
    setActiveFilter('All');
    setSortBy('relevance_score');
    // FIX: Reset trafficFilter state.
    setTrafficFilter(1000000);
  }, [directories]);


  if (isLoading) {
    return (
      <div className="mt-8 p-6 bg-transparent rounded-lg">
        <div className="space-y-4 animate-pulse">
          <DirectoryCardSkeleton />
          <DirectoryCardSkeleton />
          <DirectoryCardSkeleton />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mt-8 p-6 bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-600 text-red-700 dark:text-red-300 rounded-lg shadow-md">
        <h3 className="font-bold">Error</h3>
        <p>{error}</p>
      </div>
    );
  }

  if (directories.length === 0 && !isLoading) {
    return null;
  }

  return (
    <div className="mt-8">
      <div className="p-6 bg-white dark:bg-dark-card rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Results</h2>
        {/* FIX: Pass props that match the FilterControlsProps interface to resolve the type error. */}
        <FilterControls
          directories={directories}
          typeFilter={activeFilter}
          setTypeFilter={setActiveFilter}
          trafficFilter={trafficFilter}
          setTrafficFilter={setTrafficFilter}
        />
        <div className="space-y-4">
          {filteredAndSortedDirectories.length > 0 ? (
            filteredAndSortedDirectories.map((dir, index) => (
              <DirectoryCard key={`${dir.url}-${index}`} directory={dir} />
            ))
          ) : (
            <p className="text-center text-gray-500 dark:text-gray-400 py-8">No results match the current filter.</p>
          )}
        </div>
      </div>

      {sources.length > 0 && (
        <div className="mt-8 p-6 bg-white dark:bg-dark-card rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-2 text-gray-800 dark:text-gray-200">Sources</h3>
          <div className="flex flex-wrap gap-2">
            {sources.map((source, index) => (
              <SourceLink key={index} source={source} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
