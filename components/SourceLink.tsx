
import React from 'react';
import { GroundingChunk } from '../types';
import { WebIcon, MapPinIcon } from './icons/SourceIcons';

interface SourceLinkProps {
  source: GroundingChunk;
}

export const SourceLink: React.FC<SourceLinkProps> = ({ source }) => {
  if (source.web) {
    return (
      <a
        href={source.web.uri}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center text-sm bg-gray-100 dark:bg-gray-700 text-blue-600 dark:text-blue-400 rounded-full px-3 py-1 hover:bg-gray-200 dark:hover:bg-gray-600 transition"
      >
        <WebIcon />
        <span className="ml-1.5 truncate" title={source.web.title}>{source.web.title}</span>
      </a>
    );
  }

  if (source.maps) {
    return (
      <a
        href={source.maps.uri}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center text-sm bg-gray-100 dark:bg-gray-700 text-green-600 dark:text-green-400 rounded-full px-3 py-1 hover:bg-gray-200 dark:hover:bg-gray-600 transition"
      >
        <MapPinIcon />
        <span className="ml-1.5 truncate" title={source.maps.title}>{source.maps.title}</span>
      </a>
    );
  }

  return null;
};
