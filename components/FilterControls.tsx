import React, { useMemo } from 'react';
import { Directory } from '../types';

interface FilterControlsProps {
  directories: Directory[];
  typeFilter: string;
  setTypeFilter: (filter: string) => void;
  trafficFilter: number;
  setTrafficFilter: (rank: number) => void;
}

export const FilterControls: React.FC<FilterControlsProps> = ({ directories, typeFilter, setTypeFilter, trafficFilter, setTrafficFilter }) => {
  const directoryTypes = useMemo(() => ['All', ...Array.from(new Set(directories.map(d => d.type)))], [directories]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4">
        <label htmlFor="typeFilter" className="text-sm font-medium text-text-secondary mb-1 sm:mb-0">Directory Type</label>
        <select
          id="typeFilter"
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="flex-grow px-3 py-1.5 bg-white border border-border-color rounded-md focus:ring-primary focus:border-primary transition text-sm"
        >
          {directoryTypes.map(type => <option key={type} value={type}>{type}</option>)}
        </select>
      </div>
      <div className="space-y-2">
        <label htmlFor="trafficFilter" className="text-sm font-medium text-text-secondary flex justify-between">
          <span>Max Traffic Rank</span>
          <span>{trafficFilter.toLocaleString()}</span>
        </label>
        <input
          id="trafficFilter"
          type="range"
          min="1000"
          max="1000000"
          step="1000"
          value={trafficFilter}
          onChange={(e) => setTrafficFilter(Number(e.target.value))}
          className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer"
        />
      </div>
    </div>
  );
};
