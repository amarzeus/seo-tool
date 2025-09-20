'use client';

import React, { useState } from 'react';
import { scrapeWebsite } from '@/lib/scraper';
import { analyzeSEO } from '@/lib/gemini';
import { SEOResults } from '@/types';

interface WebsiteScannerProps {
  onAnalysisComplete: (results: SEOResults) => void;
}

const WebsiteScanner: React.FC<WebsiteScannerProps> = ({ onAnalysisComplete }) => {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    setLoading(true);
    setError(null);
    try {
      const scrapedData = await scrapeWebsite(url);
      const results = await analyzeSEO(url, scrapedData);
      onAnalysisComplete(results);
    } catch (err) {
      setError('Failed to analyze website. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 max-w-xl mx-auto">
      <input
        type="url"
        placeholder="Enter website URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        className="w-full p-2 border rounded mb-2"
      />
      <button
        onClick={handleAnalyze}
        disabled={loading || !url}
        className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
      >
        {loading ? 'Analyzing...' : 'Analyze'}
      </button>
      {error && <p className="text-red-600 mt-2">{error}</p>}
    </div>
  );
};

export default WebsiteScanner;
