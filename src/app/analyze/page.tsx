'use client';

import React, { useState } from 'react';
import WebsiteScanner from '@/components/WebsiteScanner';
import SEOResultsComponent from '@/components/SEOResults';
import type { SEOResults } from '@/types';

const AnalyzePage: React.FC = () => {
  const [results, setResults] = useState<SEOResults | null>(null);

  return (
    <div className="min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-6">SEO Analysis Tool</h1>
      <WebsiteScanner onAnalysisComplete={setResults} />
      {results && <SEOResultsComponent results={results} />}
    </div>
  );
};

export default AnalyzePage;
