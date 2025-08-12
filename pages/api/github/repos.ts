// pages/api/github/repos.ts
import { NextApiRequest, NextApiResponse } from 'next';
import { fetchGitHubRepos } from '@/lib/github';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { limit } = req.query;
    const repoLimit = limit ? parseInt(limit as string) : 6;

    const repos = await fetchGitHubRepos(repoLimit);

    // Cache for 1 hour
    res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
    
    res.status(200).json(repos);
  } catch (error) {
    console.error('Error in GitHub repos API:', error);
    res.status(500).json({ error: 'Failed to fetch repositories' });
  }
}

