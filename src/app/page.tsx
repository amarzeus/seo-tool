import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8">
      <h1 className="text-4xl font-bold mb-8">SEO Gemini AI Tool</h1>
      <p className="mb-6 text-center max-w-xl">
        Analyze your website's SEO with the power of Gemini AI. Get actionable recommendations to improve your search rankings.
      </p>
      <Link
        href="/analyze"
        className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 transition"
      >
        Start Analyzing
      </Link>
    </div>
  );
}
