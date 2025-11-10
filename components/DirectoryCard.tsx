import React from 'react';
import { Directory, DirectoryType } from '../types';
import { BusinessIcon, BlogIcon, NewsIcon, ReviewIcon, ForumIcon, LinkIcon } from './icons/DirectoryIcons';
import { MapPinIcon } from './icons/SourceIcons';

const TypeIcon: React.FC<{ type: DirectoryType }> = ({ type }) => {
  const icons: Record<DirectoryType, React.ReactElement> = {
    'Business Directory': <BusinessIcon />,
    'Blog': <BlogIcon />,
    'News': <NewsIcon />,
    'Review Site': <ReviewIcon />,
    'Forum': <ForumIcon />,
    'Listing': <BusinessIcon />,
    'Other': <LinkIcon />,
  };
  return <div className="mr-2 text-gray-500 dark:text-gray-400">{icons[type] || <LinkIcon />}</div>;
};

const ScoreBar: React.FC<{ score: number; label: string }> = ({ score, label }) => {
  const width = Math.max(5, score * 100); // at least 5% width to be visible
  let colorClass = 'bg-red-500';
  if (score > 0.7) {
    colorClass = 'bg-green-500';
  } else if (score > 0.4) {
    colorClass = 'bg-yellow-500';
  }

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-1 text-xs text-gray-500 dark:text-gray-400">
        <span>{label}</span>
        <span>{Math.round(score * 100)}%</span>
      </div>
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
        <div className={`${colorClass} h-1.5 rounded-full`} style={{ width: `${width}%` }}></div>
      </div>
    </div>
  );
};


export const DirectoryCard: React.FC<{ directory: Directory }> = ({ directory }) => {
  const { directory_name, url, description, type, city, state, country, relevance_score, geo_accuracy } = directory;
  const location = [city, state, country].filter(Boolean).join(', ');

  return (
    <div className="bg-white dark:bg-dark-card border border-gray-200 dark:border-dark-border rounded-lg shadow-sm p-4 transition-all hover:shadow-md">
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <a href={url} target="_blank" rel="noopener noreferrer" className="text-lg font-bold text-primary hover:underline hover:text-primary-hover">
            {directory_name}
          </a>
          {location && (
            <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mt-1">
              <MapPinIcon />
              <span className="ml-1.5">{location}</span>
            </div>
          )}
        </div>
        <a href={url} target="_blank" rel="noopener noreferrer" title="Visit site" className="p-2 text-gray-400 hover:text-primary transition-colors">
          <LinkIcon />
        </a>
      </div>
      <p className="text-sm text-gray-600 dark:text-gray-300 my-3">{description}</p>
      <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 mt-4 pt-4 border-t border-gray-200 dark:border-gray-700/50">
        <div className="flex items-center capitalize bg-gray-100 dark:bg-gray-700 rounded-full px-2 py-0.5">
          <TypeIcon type={type} />
          <span>{type}</span>
        </div>
        <div className="flex gap-4 w-1/2">
            <ScoreBar score={relevance_score} label="Relevance" />
            <ScoreBar score={geo_accuracy} label="Geo Accuracy" />
        </div>
      </div>
    </div>
  );
};
