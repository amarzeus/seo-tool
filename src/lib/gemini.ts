import { GoogleGenerativeAI } from '@google/generative-ai';
import type { SEOResults, KeywordData, ScrapedData } from '@/types';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

export async function analyzeSEO(url: string, scrapedData: ScrapedData): Promise<SEOResults> {
  const prompt = `
Analyze the following website data for SEO optimization and provide a comprehensive report:

URL: ${url}
Title: ${scrapedData.title}
Meta Description: ${scrapedData.metaDescription}
H1 Tags: ${scrapedData.h1Tags.join(', ')}
H2 Tags: ${scrapedData.h2Tags.join(', ')}
Content Preview: ${scrapedData.content.substring(0, 1000)}...

Please provide:
1. An overall SEO score (0-100)
2. List of SEO issues with severity (low/medium/high), description, and suggestions
3. Actionable recommendations categorized by impact (low/medium/high)
4. Keyword suggestions with estimated volume and difficulty

Format the response as JSON with the following structure:
{
  "score": number,
  "issues": [{"type": "meta|content|technical|mobile", "severity": "low|medium|high", "description": "string", "suggestion": "string"}],
  "recommendations": [{"category": "string", "title": "string", "description": "string", "impact": "low|medium|high"}],
  "keywords": [{"keyword": "string", "volume": number, "difficulty": number, "suggestions": ["string"]}]
}
`;

  const result = await model.generateContent(prompt);
  const response = await result.response;
  const text = response.text();

  try {
    const parsed = JSON.parse(text);
    return parsed;
  } catch (error) {
    // Fallback parsing if JSON is not clean
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    throw new Error('Failed to parse Gemini response');
  }
}

export async function getKeywordSuggestions(content: string): Promise<KeywordData[]> {
  const prompt = `
Analyze the following content and suggest relevant keywords for SEO:

Content: ${content.substring(0, 2000)}

Provide keyword suggestions with estimated search volume and difficulty. Format as JSON array:
[{"keyword": "string", "volume": number, "difficulty": number, "suggestions": ["string"]}]
`;

  const result = await model.generateContent(prompt);
  const response = await result.response;
  const text = response.text();

  try {
    return JSON.parse(text);
  } catch (error) {
    return [];
  }
}
