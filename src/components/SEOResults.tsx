'use client';

import React from 'react';
import { SEOResults } from '@/types';

interface SEOResultsProps {
  results: SEOResults;
}

const SEOResultsComponent: React.FC<SEOResultsProps> = ({ results }) => {
  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">SEO Analysis Results</h2>
      <div className="mb-4">
        <h3 className="text-lg font-semibold">Overall Score: {results.score}/100</h3>
      </div>

      <div className="mb-4">
        <h3 className="text-lg font-semibold">Issues</h3>
        <ul>
          {results.issues.map((issue, index) => (
            <li key={index} className="mb-2">
              <span className={`px-2 py-1 rounded text-sm ${
                issue.severity === 'high' ? 'bg-red-200' :
                issue.severity === 'medium' ? 'bg-yellow-200' : 'bg-green-200'
              }`}>
                {issue.severity}
              </span>
              <strong>{issue.type}:</strong> {issue.description}
              <br />
              <em>Suggestion: {issue.suggestion}</em>
            </li>
          ))}
        </ul>
      </div>

      <div className="mb-4">
        <h3 className="text-lg font-semibold">Recommendations</h3>
        <ul>
          {results.recommendations.map((rec, index) => (
            <li key={index} className="mb-2">
              <span className={`px-2 py-1 rounded text-sm ${
                rec.impact === 'high' ? 'bg-green-200' :
                rec.impact === 'medium' ? 'bg-blue-200' : 'bg-gray-200'
              }`}>
                {rec.impact} impact
              </span>
              <strong>{rec.category}:</strong> {rec.title}
              <br />
              {rec.description}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="text-lg font-semibold">Keyword Suggestions</h3>
        <ul>
          {results.keywords.map((kw, index) => (
            <li key={index} className="mb-2">
              <strong>{kw.keyword}</strong> (Volume: {kw.volume}, Difficulty: {kw.difficulty})
              <br />
              Suggestions: {kw.suggestions.join(', ')}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default SEOResultsComponent;
