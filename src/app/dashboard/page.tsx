'use client';

import React, { useEffect, useState } from 'react';
import { getUserAnalyses } from '@/lib/supabase';
import type { WebsiteAnalysis } from '@/types';

const DashboardPage: React.FC = () => {
  const [analyses, setAnalyses] = useState<WebsiteAnalysis[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalyses = async () => {
      try {
        // For now, use a placeholder user ID
        const userId = 'placeholder-user-id';
        const data = await getUserAnalyses(userId);
        setAnalyses(data);
      } catch (error) {
        console.error('Failed to fetch analyses:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalyses();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div className="min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      <h2 className="text-xl mb-4">Your SEO Analyses</h2>
      {analyses.length === 0 ? (
        <p>No analyses yet. Start by analyzing a website!</p>
      ) : (
        <ul>
          {analyses.map((analysis) => (
            <li key={analysis.id} className="mb-4 p-4 border rounded">
              <h3 className="font-semibold">{analysis.url}</h3>
              <p>Score: {analysis.results.score}/100</p>
              <p>Issues: {analysis.results.issues.length}</p>
              <p>Recommendations: {analysis.results.recommendations.length}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default DashboardPage;
