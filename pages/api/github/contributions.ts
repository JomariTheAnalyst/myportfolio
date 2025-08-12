// pages/api/github/contributions.ts
import { NextApiRequest, NextApiResponse } from 'next';
import { fetchGitHubContributions } from '@/lib/github';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const contributions = await fetchGitHubContributions();

    // Cache for 1 hour
    res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
    
    res.status(200).json(contributions);
  } catch (error) {
    console.error('Error in GitHub contributions API:', error);
    res.status(500).json({ error: 'Failed to fetch contributions' });
  }
}

