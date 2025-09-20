export interface WebsiteAnalysis {
  id: string;
  url: string;
  userId: string;
  createdAt: Date;
  results: SEOResults;
}

export interface SEOResults {
  score: number;
  issues: SEOIssue[];
  recommendations: Recommendation[];
  keywords: KeywordData[];
}

export interface SEOIssue {
  type: 'meta' | 'content' | 'technical' | 'mobile';
  severity: 'low' | 'medium' | 'high';
  description: string;
  suggestion: string;
}

export interface Recommendation {
  category: string;
  title: string;
  description: string;
  impact: 'low' | 'medium' | 'high';
}

export interface KeywordData {
  keyword: string;
  volume: number;
  difficulty: number;
  suggestions: string[];
}

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  analyses: WebsiteAnalysis[];
}

export interface ScrapedData {
  title: string;
  metaDescription: string;
  h1Tags: string[];
  h2Tags: string[];
  content: string;
  images: string[];
  links: string[];
}
