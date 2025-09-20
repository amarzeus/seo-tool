# SEO Gemini AI Tool

An open-source SEO optimization tool powered by Google's Gemini AI that analyzes websites and provides actionable SEO recommendations.

## Features

- **Website Analysis**: Scan any website for SEO issues
- **AI-Powered Recommendations**: Get intelligent suggestions using Gemini AI
- **Keyword Research**: Discover relevant keywords and their difficulty
- **User Dashboard**: Track your analysis history
- **Real-time Results**: Instant feedback on SEO performance

## Tech Stack

- **Frontend**: Next.js 14, TypeScript, Tailwind CSS
- **AI**: Google Gemini AI
- **Scraping**: Puppeteer
- **Database**: Supabase
- **Deployment**: Vercel

## Getting Started

1. Clone the repository
2. Install dependencies: `npm install`
3. Set up environment variables (see .env.local.example)
4. Run the development server: `npm run dev`

## Environment Variables

Create a `.env.local` file with:

```
GEMINI_API_KEY=your_gemini_api_key
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Usage

1. Visit the homepage and click "Start Analyzing"
2. Enter a website URL
3. View the comprehensive SEO analysis and recommendations

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License
