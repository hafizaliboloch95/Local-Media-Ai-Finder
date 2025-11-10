import React, { useState, useMemo, useEffect } from 'react';
import { Header } from './components/Header';
import { SearchForm } from './components/SearchForm';
import { ResultsTable } from './components/ResultsTable';
import { FilterControls } from './components/FilterControls';
import { AiInsights } from './components/AiInsights';
import { ExportControls } from './components/ExportControls';
import { findDirectories, getAiInsights } from './services/geminiService';
import { Directory } from './types';
import { Footer } from './components/Footer';
import { AuthControls } from './components/AuthControls';

const App: React.FC = () => {
  const [allDirectories, setAllDirectories] = useState<Directory[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<{ niche: string; location: string } | null>(null);

  // Auth state
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

  // Rate limiting state
  const [isSearchRateLimited, setIsSearchRateLimited] = useState<boolean>(false);
  const [isInsightRateLimited, setIsInsightRateLimited] = useState<boolean>(false);

  // Filtering state
  const [typeFilter, setTypeFilter] = useState<string>('All');
  const [trafficFilter, setTrafficFilter] = useState<number>(1000000);

  // Pagination state
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 10;

  // AI Insights state
  const [aiInsight, setAiInsight] = useState<string | null>(null);
  const [isInsightLoading, setIsInsightLoading] = useState<boolean>(false);

  const handleLogin = () => setIsLoggedIn(true);
  const handleLogout = () => {
    setIsLoggedIn(false);
    // Optional: clear results on logout
    // setAllDirectories([]);
    // setSearchQuery(null);
    // setAiInsight(null);
  };

  const handleSearch = async (niche: string, location: string) => {
    if (!isLoggedIn) return;
    setIsLoading(true);
    setError(null);
    setAllDirectories([]);
    setAiInsight(null);
    setCurrentPage(1);
    setSearchQuery({ niche, location });
    setIsSearchRateLimited(true);

    try {
      const response = await findDirectories(niche, location);
      setAllDirectories(response.directories);
    } catch (e) {
      const error = e as Error;
      setError(`An error occurred: ${error.message}. Please try again.`);
      console.error(e);
    } finally {
      setIsLoading(false);
      setTimeout(() => setIsSearchRateLimited(false), 5000); // 5 second cooldown
    }
  };

  const handleGetInsights = async () => {
    if (!isLoggedIn || !searchQuery || allDirectories.length === 0) return;
    setIsInsightLoading(true);
    setAiInsight(null);
    setIsInsightRateLimited(true);
    try {
      const insight = await getAiInsights(allDirectories, searchQuery.niche, searchQuery.location);
      setAiInsight(insight);
    } catch (e) {
      const error = e as Error;
      setAiInsight(`Failed to generate insights: ${error.message}`);
    } finally {
      setIsInsightLoading(false);
      setTimeout(() => setIsInsightRateLimited(false), 5000); // 5 second cooldown
    }
  };

  const filteredDirectories = useMemo(() => {
    return allDirectories
      .filter(dir => typeFilter === 'All' || dir.type === typeFilter)
      .filter(dir => dir.traffic_rank === null || dir.traffic_rank <= trafficFilter);
  }, [allDirectories, typeFilter, trafficFilter]);

  const paginatedDirectories = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredDirectories.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredDirectories, currentPage]);

  const totalPages = Math.ceil(filteredDirectories.length / itemsPerPage);

  return (
    <div className="min-h-screen flex flex-col text-text-primary">
      <div className="flex-grow container mx-auto p-4 md:p-6 lg:p-8 max-w-6xl">
        <Header>
            <AuthControls isLoggedIn={isLoggedIn} onLogin={handleLogin} onLogout={handleLogout} />
        </Header>
        <main className="mt-8 space-y-8">
          <section id="search_section" className="p-6 bg-white rounded-xl shadow-soft border border-border-color">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Search for Directories</h2>
              {!isLoggedIn && <span className="text-sm text-yellow-600 font-semibold">Please log in to search.</span>}
            </div>
            <SearchForm onSearch={handleSearch} isLoading={isLoading || isSearchRateLimited} isLoggedIn={isLoggedIn} />
          </section>

          {allDirectories.length > 0 && isLoggedIn && (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                  <section id="filters_section" className="p-6 bg-white rounded-xl shadow-soft border border-border-color">
                    <h2 className="text-xl font-bold mb-4">Filter & Sort</h2>
                    <FilterControls
                      directories={allDirectories}
                      typeFilter={typeFilter}
                      setTypeFilter={setTypeFilter}
                      trafficFilter={trafficFilter}
                      setTrafficFilter={setTrafficFilter}
                    />
                  </section>
                  <section id="results_section" className="p-6 bg-white rounded-xl shadow-soft border border-border-color">
                    <h2 className="text-xl font-bold mb-4">Search Results</h2>
                    <ResultsTable
                      directories={paginatedDirectories}
                      isLoading={isLoading}
                      error={error}
                      currentPage={currentPage}
                      totalPages={totalPages}
                      setCurrentPage={setCurrentPage}
                    />
                  </section>
                </div>
                <div className="space-y-8">
                  <section id="ai_insight_section" className="p-6 bg-white rounded-xl shadow-soft border border-border-color">
                    <AiInsights
                      onGetInsights={handleGetInsights}
                      insight={aiInsight}
                      isLoading={isInsightLoading || isInsightRateLimited}
                      hasResults={allDirectories.length > 0}
                      isLoggedIn={isLoggedIn}
                    />
                  </section>
                   <section id="export_section" className="p-6 bg-white rounded-xl shadow-soft border border-border-color">
                    <ExportControls directories={filteredDirectories} isLoggedIn={isLoggedIn}/>
                  </section>
                </div>
              </div>
            </>
          )}

          {isLoading && !isLoggedIn && ( // Show login prompt if loading is triggered while logged out
             <div className="text-center p-8">
               <p className="font-semibold text-text-secondary">Please log in to begin a search.</p>
            </div>
          )}

          {isLoading && isLoggedIn &&(
            <div className="text-center p-8">
              <p>Loading results...</p>
            </div>
          )}
          
          {error && !isLoading && (
            <div className="p-6 bg-red-50 border border-red-200 text-red-700 rounded-xl">
              <h3 className="font-bold">Error</h3>
              <p>{error}</p>
            </div>
          )}
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default App;