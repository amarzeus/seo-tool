import { createClient } from '@supabase/supabase-js';
import type { SEOResults, WebsiteAnalysis } from '@/types';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseKey);

export async function saveAnalysis(userId: string, url: string, results: SEOResults): Promise<void> {
  const { error } = await supabase
    .from('website_analyses')
    .insert({
      user_id: userId,
      url,
      results,
      created_at: new Date().toISOString(),
    });

  if (error) throw error;
}

export async function getUserAnalyses(userId: string): Promise<WebsiteAnalysis[]> {
  const { data, error } = await supabase
    .from('website_analyses')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data.map(item => ({
    id: item.id,
    url: item.url,
    userId: item.user_id,
    createdAt: new Date(item.created_at),
    results: item.results,
  }));
}
