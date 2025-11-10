import React, { useState } from 'react';
import { SearchIcon } from './icons/ActionIcons';

interface SearchFormProps {
  onSearch: (niche: string, location: string) => void;
  isLoading: boolean;
  isLoggedIn: boolean;
}

export const SearchForm: React.FC<SearchFormProps> = ({ onSearch, isLoading, isLoggedIn }) => {
  const [niche, setNiche] = useState('');
  const [location, setLocation] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (niche.trim() && isLoggedIn) {
      onSearch(niche, location);
    }
  };

  const isButtonDisabled = isLoading || !niche.trim() || !isLoggedIn;

  return (
    <form onSubmit={handleSubmit} className="space-y-4 md:space-y-0 md:flex md:items-end md:space-x-4">
      <div className="flex-grow">
        <label htmlFor="niche" className="block text-sm font-medium text-text-secondary mb-1">
          Business / Niche
        </label>
        <input
          id="niche"
          type="text"
          value={niche}
          onChange={(e) => setNiche(e.target.value)}
          placeholder="e.g., Towing, Real Estate, HVAC"
          required
          className="w-full px-4 py-2 bg-secondary border border-border-color rounded-md focus:ring-primary focus:border-primary transition"
        />
      </div>

      <div className="flex-grow">
        <label htmlFor="location" className="block text-sm font-medium text-text-secondary mb-1">
          Location (Optional)
        </label>
        <input
          id="location"
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="e.g., Austin, TX or Canada"
          className="w-full px-4 py-2 bg-secondary border border-border-color rounded-md focus:ring-primary focus:border-primary transition"
        />
      </div>

      <button
        type="submit"
        disabled={isButtonDisabled}
        className="w-full md:w-auto flex items-center justify-center px-6 py-2 bg-primary text-white font-semibold rounded-md hover:bg-primary-hover disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        title={!isLoggedIn ? "Please log in to search" : isLoading ? "Rate limit active" : ""}
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Searching...
          </>
        ) : (
          <>
            <SearchIcon />
            <span className="ml-2">Find Directories</span>
          </>
        )}
      </button>
    </form>
  );
};