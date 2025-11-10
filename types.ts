export enum SearchMode {
  SearchGrounding = 'search_grounding',
  MapsGrounding = 'maps_grounding',
  ThinkingMode = 'thinking_mode',
}

export interface GroundingChunk {
  web?: {
    uri: string;
    title: string;
  };
  maps?: {
    uri:string;
    title: string;
  }
}

export type DirectoryType = 'Business Directory' | 'Blog' | 'News' | 'Review Site' | 'Forum' | 'Listing' | 'Other';

export interface Directory {
  directory_name: string;
  url: string;
  description: string;
  type: DirectoryType;
  city: string | null;
  state: string | null;
  country: string | null;
  relevance_score: number; // 0.0 to 1.0
  geo_accuracy: number; // 0.0 to 1.0
  traffic_rank: number | null; // A lower number is better
}
