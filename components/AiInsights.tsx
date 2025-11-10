import React from 'react';

interface AiInsightsProps {
  onGetInsights: () => void;
  insight: string | null;
  isLoading: boolean;
  hasResults: boolean;
  isLoggedIn: boolean;
}

export const AiInsights: React.FC<AiInsightsProps> = ({ onGetInsights, insight, isLoading, hasResults, isLoggedIn }) => {
  const isButtonDisabled = isLoading || !hasResults || !isLoggedIn;
  
  const getButtonTitle = () => {
    if (!isLoggedIn) return "Please log in to get insights";
    if (!hasResults) return "Perform a search to generate insights";
    if (isLoading) return "Rate limit active";
    return "";
  }

  return (
    <div className="space-y-4">
        <h2 className="text-xl font-bold">AI Insights</h2>
        <button
            onClick={onGetInsights}
            disabled={isButtonDisabled}
            title={getButtonTitle()}
            className="w-full flex items-center justify-center px-4 py-2 bg-primary text-white font-semibold rounded-md hover:bg-primary-hover disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
            {isLoading ? (
                'Analyzing...'
            ) : (
                <>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 2a8 8 0 100 16 8 8 0 000-16zM5 10a1 1 0 011-1h2a1 1 0 110 2H6a1 1 0 01-1-1zm3 1a1 1 0 100 2h2a1 1 0 100-2H8zm4-4a1 1 0 110-2h2a1 1 0 110 2h-2z" clipRule="evenodd" />
                        <path d="M15 9a1 1 0 10-2 0v2a1 1 0 102 0V9z" />
                    </svg>
                    Get AI Insights
                </>
            )}
        </button>
        
        <div className="p-4 bg-secondary rounded-md min-h-[150px] text-sm text-text-secondary italic">
            {isLoading && <p>Generating insights from Gemini...</p>}
            {!isLoading && !insight && <p>{isLoggedIn ? "Click the button above to analyze your search results and get strategic recommendations." : "Please log in and perform a search to get AI insights."}</p>}
            {!isLoading && insight && <p className="whitespace-pre-wrap font-sans not-italic text-text-primary">{insight}</p>}
        </div>
    </div>
  );
};