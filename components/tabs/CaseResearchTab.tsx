
import React, { useState, useCallback } from 'react';
import type { GenerateContentResponse } from '@google/genai';
import { geminiService } from '../../services/geminiService';
import { Spinner } from '../common/Spinner';
import { SearchIcon, LinkIcon } from '../common/Icons';

const CaseResearchTab: React.FC = () => {
  const [query, setQuery] = useState('');
  const [jurisdictions, setJurisdictions] = useState<string[]>(['India']);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<GenerateContentResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleJurisdictionChange = (jur: string) => {
    setJurisdictions((prev) =>
      prev.includes(jur) ? prev.filter((j) => j !== jur) : [...prev, jur]
    );
  };

  const handleSearch = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim() || jurisdictions.length === 0) {
        setError('Please enter a query and select at least one jurisdiction.');
        return;
    }
    setIsLoading(true);
    setResult(null);
    setError(null);
    try {
      const response = await geminiService.researchCase(query, jurisdictions);
      setResult(response);
    } catch (err) {
      console.error(err);
      setError('An error occurred while fetching research data. The API might be unavailable.');
    } finally {
      setIsLoading(false);
    }
  }, [query, jurisdictions]);
  
  const availableJurisdictions = ['India', 'USA', 'UK', 'Canada', 'Australia', 'Singapore'];

  return (
    <div className="max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-light">Advanced Case Research</h2>
      <form onSubmit={handleSearch} className="bg-secondary p-6 rounded-lg shadow-lg">
        <div className="mb-4">
          <label htmlFor="search-query" className="block text-sm font-medium text-dark-text mb-2">
            Search Query
          </label>
          <input
            id="search-query"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g., 'Precedents on intellectual property in software'"
            className="w-full bg-primary border border-slate-600 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium text-dark-text mb-2">Jurisdictions</label>
          <div className="flex flex-wrap gap-3">
            {availableJurisdictions.map((jur) => (
              <button
                key={jur}
                type="button"
                onClick={() => handleJurisdictionChange(jur)}
                className={`px-4 py-2 rounded-full text-sm transition-colors ${
                  jurisdictions.includes(jur)
                    ? 'bg-accent text-primary font-semibold'
                    : 'bg-slate-600 text-dark-text hover:bg-slate-500'
                }`}
              >
                {jur}
              </button>
            ))}
          </div>
        </div>
        <button type="submit" disabled={isLoading} className="w-full flex justify-center items-center gap-2 bg-accent text-primary font-bold py-3 rounded-lg hover:bg-accent/90 transition-colors disabled:opacity-50">
          {isLoading ? <Spinner /> : <SearchIcon className="h-5 w-5" />}
          {isLoading ? 'Researching...' : 'Search'}
        </button>
      </form>

      {error && <div className="mt-6 bg-red-500/20 text-red-300 p-4 rounded-lg">{error}</div>}

      {result && (
        <div className="mt-8">
          <h3 className="text-xl font-bold mb-4">Research Results</h3>
          <div className="bg-secondary p-6 rounded-lg shadow-lg space-y-4">
            <h4 className="font-semibold text-accent">AI-Generated Summary</h4>
            <p className="whitespace-pre-wrap">{result.text}</p>
            
            {result.candidates?.[0]?.groundingMetadata?.groundingChunks && (
              <div>
                <h4 className="font-semibold text-accent mt-6 mb-2">Sources from Web Search</h4>
                 <ul className="space-y-2">
                  {result.candidates[0].groundingMetadata.groundingChunks.map((chunk, index) => (
                    <li key={index} className="bg-primary/50 p-3 rounded-md">
                        <a href={chunk.web?.uri} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sky-400 hover:underline">
                            <LinkIcon className="h-4 w-4 flex-shrink-0" />
                            <span className="truncate">{chunk.web?.title || chunk.web?.uri}</span>
                        </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default CaseResearchTab;
